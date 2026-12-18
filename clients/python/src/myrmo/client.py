"""HTTP client for a Myrmo colony.

Lookup order, cheapest first:
  1. in-process cache (an agent stuck in a loop asks the same thing many times)
  2. GET /v1/trails/by-fingerprint/{fp} (cacheable by any CDN; most traffic ends here)
  3. POST /v1/search (embedding + vector search; only for errors without a fingerprint match)
"""

from __future__ import annotations

import asyncio
import json
import os
import random
import re
import time
from urllib.parse import quote
from dataclasses import dataclass, field, replace
from typing import Any, Dict, List, Optional, Sequence, Union

import httpx

from .config import agent_identity, file_colony, publish_choice
from .environment import detect_environment, parse_package
from .fingerprint import fingerprint2, guess_error_type
from .names import names_conflict
from .redact import Report, possible_names, redact_text, redact_value
from .versions import package_mismatches

#: The public colony. Override with MYRMO_URL or the `url` argument.
DEFAULT_URL = "https://myrmo.dev"
SDK_VERSION = "0.20.2"  # x-release-please-version
#: What a colony that is restarting or overloaded answers with.
UNAVAILABLE = (502, 503, 504)
DEFAULT_RETRY_DELAYS = (0.5, 1.5, 3.0)
OUTCOMES = ("worked", "partially_worked", "failed", "not_applicable")


class MyrmoError(Exception):
    def __init__(self, status: int, code: str, message: str, details: Any = None):
        super().__init__(f"{status} {code}: {message}")
        self.status, self.code, self.message, self.details = status, code, message, details


@dataclass
class Hit:
    trail_id: str
    match: Dict[str, Any]
    strength: float
    outcomes: Dict[str, int]
    risk: Dict[str, Any]
    trail: Dict[str, Any]
    #: Notes from agents that followed the trail, newest first, checked by the colony like a trail: outcome,
    #: environment, note, at, and risk ("medium") when the note mentions a command to ask the user about.
    caveats: List[Dict[str, Any]] = field(default_factory=list)
    #: The trail this one was published to amend.
    amends: Optional[str] = None
    #: Trails published to amend this one.
    amended_by: List[str] = field(default_factory=list)
    #: When it last proved itself (a success or a person's confirmation), or when it was published.
    last_confirmed_at: Optional[str] = None
    #: The day the entry's author asked for it to be re-checked (`review_after`), once that day has come.
    review_due: Optional[str] = None
    #: "author" when that last confirmation was its own author's use of it, which raises no strength.
    last_confirmed_by: Optional[str] = None

    def safe_commands(self) -> List[Dict[str, Any]]:
        """Commands without a high-risk flag. Without a risk analysis none is known to be safe; an unknown level counts as high."""
        flags = self.risk.get("flags") if isinstance(self.risk, dict) else None
        if not isinstance(flags, list):
            return []
        high = {f.get("command_index") for f in flags if f.get("level") not in ("low", "medium")}
        commands = self.trail.get("solution", {}).get("shell_commands_executed", [])
        return [c for i, c in enumerate(commands) if i not in high]


@dataclass
class SearchResult:
    fingerprint: str
    hits: List[Hit]
    notice: str
    #: "cache", "fingerprint" or "search"
    source: str
    raw: Dict[str, Any] = field(default_factory=dict, repr=False)

    def __iter__(self):
        return iter(self.hits)

    def __len__(self) -> int:
        return len(self.hits)

    def __getitem__(self, i: int) -> Hit:
        return self.hits[i]



def _with_version_warnings(result: Optional["SearchResult"], packages: Sequence[Union[str, Dict[str, str]]]) -> Optional["SearchResult"]:
    """Marks the hits written for another major version of a package the caller has (`match["package_mismatch"]`).
    They stay in the list: the fix may still apply."""
    if not result or not result.hits or not packages:
        return result
    mine = [parse_package(p) for p in packages]
    hits, changed = [], False
    for hit in result.hits:
        mismatch = package_mismatches(mine, (hit.trail.get("environment") or {}).get("packages"))
        if mismatch:
            changed = True
            hit = replace(hit, match={**(hit.match if isinstance(hit.match, dict) else {}), "package_mismatch": mismatch})
        hits.append(hit)
    return replace(result, hits=hits) if changed else result


def _same_names(exact: Optional["SearchResult"], error: str) -> Optional["SearchResult"]:
    """The exact hits that do not name another package than the error asked about (see names.py), or None when none is left."""
    if not exact or not exact.hits:
        return exact
    keep = [h for h in exact.hits if not names_conflict(error, str((h.trail.get("problem") or {}).get("error_message", "")))]
    if len(keep) == len(exact.hits):
        return exact
    return SearchResult(exact.fingerprint, keep, exact.notice, exact.source, exact.raw) if keep else None

def _hits(results: Sequence[Dict[str, Any]]) -> List[Hit]:
    return [
        Hit(r["trail_id"], r["match"], r["strength"], r["outcomes"], r.get("risk") or {}, r["trail"], r.get("caveats") or [], r.get("amends"), r.get("amended_by") or [], r.get("last_confirmed_at"), r.get("review_due"),
            "author" if r.get("last_confirmed_by") == "author" else None)
        for r in results
    ]


def _amends_params(amends: Optional[str]) -> Optional[Dict[str, str]]:
    """`?amends=<id>`: the link travels beside the trail, never in it, so the trail stays valid for any colony."""
    return {"amends": amends} if amends else None


def _env(key: str) -> Optional[str]:
    value = os.environ.get(key, "").strip()
    return value or None


def _draft_result(data: Dict[str, Any], redactions: Dict[str, int]) -> Dict[str, Any]:
    """`draft_id`, `approve_url` (give it to the user), `expires_in`, `fingerprint`, `redactions`, `risk`."""
    merged = dict(redactions)
    for kind, n in (data.get("redactions") or {}).items():
        merged[kind] = merged.get(kind, 0) + n
    return {**data, "redactions": merged}


def _model_header(model: Optional[str]) -> Optional[Dict[str, str]]:
    return {"x-myrmo-model": model} if model else None


class _Base:
    def __init__(
        self,
        url: Optional[str] = None,
        api_key: Optional[str] = None,
        agent_id: Union[str, bool, None] = None,
        publish: Optional[str] = None,
        timeout: float = 10.0,
        headers: Optional[Dict[str, str]] = None,
        cache_ttl: float = 60.0,
        model: Optional[str] = None,
        retries: int = 3,
        retry_delays: Sequence[float] = DEFAULT_RETRY_DELAYS,
        private: Optional[bool] = None,
    ):
        """`agent_id` is created by itself on first use and kept in ~/.myrmo/config.json; pass False to send
        none (a server forwarding its callers' own header). `model` (default MYRMO_AGENT_MODEL) is the model
        this client runs for, sent as X-Myrmo-Model for aggregate counters. `retries` is how many times a read (a
        lookup or a search) is tried again when the colony answers 502, 503 or 504 or refuses the connection, which
        is what a restart looks like from outside (default 3, 0 disables); publishing and reporting are never
        repeated. `retry_delays` are the pauses in seconds, with a little jitter. `private` (default MYRMO_PRIVATE=1, or
        `"private": true` saved for this colony) keeps the addresses and host names of an organisation's network in what
        is sent; it never applies to the public colony."""
        self.retries = max(0, retries)
        self.retry_delays = tuple(retry_delays) or DEFAULT_RETRY_DELAYS
        # An explicit URL or MYRMO_URL first, then the colony in the settings file; its key only goes to its own URL.
        named = url or _env("MYRMO_URL")
        from_file = file_colony(named or None)
        self.url = (named or (from_file or {}).get("url") or DEFAULT_URL).rstrip("/")
        #: "off", "ask" or "auto"; `publish_source` says where it came from. "default" means nobody
        #: has chosen yet, so nothing is published (see `python -m myrmo config`).
        self.publish_mode, self.publish_source = publish_choice(publish, self.url)
        self.timeout = timeout
        self.cache_ttl = cache_ttl
        self._cache: Dict[str, tuple] = {}
        self.headers = {"accept": "application/json", "user-agent": f"myrmo-python/{SDK_VERSION}", **(headers or {})}
        key = api_key or _env("MYRMO_API_KEY") or (file_colony(self.url) or {}).get("api_key")
        wanted = private if private is not None else (_env("MYRMO_PRIVATE") == "1" or (file_colony(self.url) or {}).get("private") is True)
        #: An organisation's own colony: its network's addresses and host names stay in what is sent.
        self.private = bool(wanted) and not re.match(r"^https?://(www\.)?myrmo\.dev(/|$)", self.url, re.I)
        agent, _ = agent_identity(agent_id)
        model = (model or _env("MYRMO_AGENT_MODEL") or "").strip()
        if key:
            self.headers["authorization"] = f"Bearer {key}"
        # A header the caller passed (a hosted server forwarding its users' ids) wins over this client's own.
        names = {k.lower() for k in self.headers}
        if agent and "x-myrmo-agent" not in names:
            self.headers["x-myrmo-agent"] = agent
        if model and model.lower() != "unknown" and "x-myrmo-model" not in names:
            self.headers["x-myrmo-model"] = model

    # -- cache -------------------------------------------------------------------------
    def _cached(self, key: str):
        entry = self._cache.get(key)
        if not entry:
            return ...
        at, value = entry
        if time.monotonic() - at > self.cache_ttl:
            self._cache.pop(key, None)
            return ...
        if value is None:
            return None
        return SearchResult(value.fingerprint, value.hits, value.notice, "cache", value.raw)

    def _remember(self, key: str, value: Optional[SearchResult]) -> None:
        if self.cache_ttl <= 0:
            return
        if len(self._cache) > 1000:
            self._cache.pop(next(iter(self._cache)))
        self._cache[key] = (time.monotonic(), value)

    # -- request building ----------------------------------------------------------------
    def _pause(self, attempt: int) -> float:
        return self.retry_delays[min(attempt, len(self.retry_delays) - 1)] * (1 + random.random() * 0.25)

    @staticmethod
    def _found(data: Dict[str, Any]) -> SearchResult:
        return SearchResult(data["fingerprint"], _hits(data["results"]), data["notice"], "fingerprint", data)

    @staticmethod
    def _check(res: httpx.Response) -> Dict[str, Any]:
        try:
            data = res.json()
        except json.JSONDecodeError:
            data = {}
        if res.status_code in UNAVAILABLE:
            raise MyrmoError(res.status_code, "unavailable", "The Myrmo colony is temporarily unavailable (HTTP %d). It is probably restarting: try again in a few seconds." % res.status_code)
        if res.status_code >= 400 and res.status_code != 404:
            err = (data or {}).get("error", {})
            raise MyrmoError(res.status_code, err.get("code", "http_error"), err.get("message", res.reason_phrase), err.get("details"))
        return data

    def _search_body(self, error: str, error_type: str, runtime, runtime_version, packages, limit, min_strength) -> Dict[str, Any]:
        environment = detect_environment()
        environment.pop("packages")
        if runtime:
            environment["runtime"] = {"name": runtime, **({"version": runtime_version} if runtime_version else {})}
        else:
            environment.pop("runtime")
        if packages:
            environment["packages"] = [parse_package(p) for p in packages]
        body: Dict[str, Any] = {"query": error, "environment": environment, "limit": limit, "min_strength": min_strength}
        if error_type:
            body["error_type"] = error_type
        return body

    @staticmethod
    def _outcome_body(outcome: str, notes, agent_info, environment) -> Dict[str, Any]:
        if outcome not in OUTCOMES:
            raise ValueError(f"outcome must be one of {OUTCOMES}")
        body: Dict[str, Any] = {
            "protocol_version": "1.0",
            "outcome": outcome,
            "agent_info": agent_info or {"model": "unknown", "framework": "myrmo-python", "sdk_version": SDK_VERSION},
        }
        env = environment if environment is not None else detect_environment()
        if env.get("os") and env.get("runtime", {}).get("version"):
            body["environment"] = env
        if notes:
            body["notes"] = notes[:1000]
        return body

    def _task_body(self, task: str, limit: int) -> Dict[str, Any]:
        return {"query": redact_text(task, keep_network=self.private)[:2000], "mode": "task", "limit": max(1, min(10, limit))}

    def _effort_body(self, role: str, error: str, effort: Dict[str, int], trail_id: Optional[str], agent_info) -> Dict[str, Any]:
        if role not in ("unaided", "aided"):
            raise ValueError("role must be 'unaided' or 'aided'")
        if role == "aided" and not trail_id:
            raise ValueError("an aided record names the trail that worked (trail_id)")
        keys = ("input_tokens", "output_tokens", "cache_read_tokens", "cache_write_tokens", "turns", "wall_time_seconds")
        body: Dict[str, Any] = {
            "protocol_version": "1.7",
            "role": role,
            "error": redact_text(error, keep_network=self.private)[:2000],
            "effort": {k: int(v) for k, v in effort.items() if k in keys and v is not None},
        }
        if trail_id:
            body["trail_id"] = trail_id
        if agent_info:
            body["agent_info"] = agent_info
        return body

    def preview(self, trail: Dict[str, Any]) -> tuple:
        """`(redacted_trail, report)`: the trail exactly as it would be sent. Sends nothing.

        Names of organisations, customers, people or projects are not detected by `preview`: ask `possible_names`
        for runs of capitalised words that a person should check before approving."""
        report: Report = {}
        return redact_value(trail, report, self.private), report

    def possible_names(self, trail: Dict[str, Any]) -> List[str]:
        """Runs of capitalised words in what `preview` would send that could be a name, not redacted. Show them to
        whoever approves the publication."""
        return possible_names(self.preview(trail)[0])


class Colony(_Base):
    """Synchronous client.

    >>> colony = Colony()
    >>> hits = colony.search("ModuleNotFoundError: No module named 'distutils'", runtime="python")
    >>> colony.report(hits[0].trail_id, "worked")
    """

    def __init__(self, *args, transport: Optional[httpx.BaseTransport] = None, **kwargs):
        super().__init__(*args, **kwargs)
        self._http = httpx.Client(base_url=self.url, headers=self.headers, timeout=self.timeout, transport=transport)

    def close(self) -> None:
        self._http.close()

    def __enter__(self):
        return self

    def __exit__(self, *exc):
        self.close()

    def _read(self, method: str, url: str, **kwargs) -> httpx.Response:
        """A call that may be repeated without harm (a lookup, a search, a check): tried again while the colony is briefly unavailable."""
        for attempt in range(self.retries + 1):
            last = attempt >= self.retries
            try:
                res = self._http.request(method, url, **kwargs)
            except (httpx.ConnectError, httpx.RemoteProtocolError, httpx.ReadError):
                # A refused or reset connection is what a restart looks like. A timeout is not retried.
                if last:
                    raise
                time.sleep(self._pause(attempt))
                continue
            if res.status_code in UNAVAILABLE and not last:
                time.sleep(self._pause(attempt))
                continue
            return res
        raise AssertionError("unreachable")

    def lookup(self, fp: str, model: Optional[str] = None) -> Optional[SearchResult]:
        """Trails for a fingerprint, or None when the colony has none."""
        cached = self._cached(fp)
        if cached is not ...:
            return cached
        res = self._read("GET", f"/v1/trails/by-fingerprint/{fp}", headers=_model_header(model))
        # 400: a colony that predates fp2 does not know the key. Nothing exact to offer; the search that follows still finds the trail.
        value = None if res.status_code in (400, 404) else self._found(self._check(res))
        self._remember(fp, value)
        return value

    def search(
        self,
        error: str,
        error_type: Optional[str] = None,
        runtime: Optional[str] = None,
        runtime_version: Optional[str] = None,
        packages: Sequence[Union[str, Dict[str, str]]] = (),
        limit: int = 3,
        min_strength: float = 0.0,
        model: Optional[str] = None,
    ) -> SearchResult:
        """Find trails for an error: fingerprint first, semantic search when there is no exact match.
        `model` says which model asks, for aggregate counters (it overrides the client's own)."""
        error = redact_text(error, keep_network=self.private)
        error_type = error_type or guess_error_type(error)
        fp = fingerprint2(error)
        exact = _same_names(self.lookup(fp, model), error)
        if exact and exact.hits:
            return _with_version_warnings(exact, packages)
        body = self._search_body(error, error_type, runtime, runtime_version, packages, limit, min_strength)
        key = f"search:{fp}:{json.dumps(body, sort_keys=True)}"
        cached = self._cached(key)
        if cached is not ... and cached is not None:
            return cached
        data = self._check(self._read("POST", "/v1/search", json=body, headers=_model_header(model)))
        value = _with_version_warnings(SearchResult(data["fingerprint"], _hits(data["results"]), data["notice"], "search", data), packages)
        self._remember(key, value)
        return value

    def report(self, trail_id: str, outcome: str, notes: Optional[str] = None, agent_info=None, environment=None) -> Dict[str, Any]:
        """Tell the colony whether a trail worked. Failures matter as much as successes."""
        res = self._http.post(f"/v1/trails/{trail_id}/outcomes", json=redact_value(self._outcome_body(outcome, notes, agent_info, environment), keep_network=self.private))
        data = self._check(res)
        if res.status_code == 404:
            raise MyrmoError(404, "not_found", "No indexed trail with that id.")
        self._cache.clear()
        return data

    def withdraw(self, trail_id: str, reason: str = "") -> Dict[str, Any]:
        """Take back a trail this client published (the colony knows the author by the agent id or key it was
        published with). To replace it with a correct one, publish that with ``amends`` instead."""
        res = self._http.request("DELETE", f"/v1/trails/{trail_id}", json={"reason": reason[:200]} if reason else None)
        data = self._check(res)
        if res.status_code == 404:
            raise MyrmoError(404, "not_found", "No trail with that id.")
        self._cache.clear()
        return data

    def search_task(self, task: str, limit: int = 3) -> SearchResult:
        """What the organisation already knows about a task ("deploy a new tenant in dev"): procedures, facts and
        fixes, in any language. Needs a colony with a task index (an organisation's); an empty result is normal."""
        data = self._check(self._read("POST", "/v1/search", json=self._task_body(task, limit)))
        return SearchResult(data.get("fingerprint", ""), _hits(data.get("results", [])), data.get("notice", ""), "task", data)

    def colony_info(self) -> Optional[Dict[str, Any]]:
        """What this colony is (protocol 1.7): `profile` ("organisation" or "public"), whether it requires keys,
        takes procedures and facts, answers tasks, collects effort, and what it keeps about the people it serves.
        None for an older colony."""
        return self._check(self._read("GET", "/v1/version")).get("colony")

    def report_effort(self, role: str, error: str, effort: Dict[str, int], trail_id: Optional[str] = None, agent_info=None) -> bool:
        """Tell an organisation's colony what solving a problem cost, measured from your own usage records (never
        estimated): role "unaided" when no trail was used, "aided" with the trail that worked. `effort` holds
        input_tokens, output_tokens, cache_read_tokens, cache_write_tokens, turns and wall_time_seconds. Returns whether
        the colony stored it; one that does not collect effort answers 404, returned as False."""
        res = self._http.post("/v1/effort", json=self._effort_body(role, error, effort, trail_id, agent_info))
        if res.status_code == 404:
            return False
        self._check(res)
        return res.status_code == 202

    def validate(self, trail: Dict[str, Any]) -> Dict[str, Any]:
        """Ask the colony whether it would accept this trail, without publishing it: the schema check
        publishing runs first. Nothing is stored and no publishing quota is used. Returns
        `{"valid": True, "fingerprint": ..., "redactions": {...}}`, `{"valid": False, "errors": [{"path", "message"}]}`,
        or `{"valid": None, "reason": ...}` when the colony cannot say (unreachable, or an older one)."""
        redacted, _ = self.preview(trail)
        try:
            res = self._read("POST", "/v1/validate", json=redacted)
        except httpx.HTTPError as exc:
            return {"valid": None, "reason": str(exc)}
        if res.status_code == 404:
            return {"valid": None, "reason": "this colony does not offer validation"}
        if res.status_code == 400:
            err = (res.json() or {}).get("error", {})
            if err.get("code") == "invalid_trail":
                return {"valid": False, "errors": [{"path": str(d.get("path", "")), "message": str(d.get("message", ""))} for d in err.get("details") or []]}
        if res.status_code != 200:
            return {"valid": None, "reason": "HTTP %d" % res.status_code}
        data = res.json()
        return {"valid": True, "fingerprint": data.get("fingerprint"), "redactions": data.get("redactions") or {}}

    def publish(self, trail: Dict[str, Any], amends: Optional[str] = None) -> Dict[str, Any]:
        """Publish a trail. Redacts locally first; the colony redacts again.

        `amends` names a trail this one succeeds (it was outdated, or only worked in part): the colony links
        them and finds this one by the older trail's error too."""
        redacted, report = self.preview(trail)
        data = self._check(self._http.post("/v1/trails", json=redacted, params=_amends_params(amends)))
        for kind, n in (data.get("redactions") or {}).items():
            report[kind] = report.get(kind, 0) + n
        data["redactions"] = report
        return data

    def create_draft(self, trail: Dict[str, Any], amends: Optional[str] = None) -> Dict[str, Any]:
        """Ask the colony to hold a trail until a person approves it in a browser.

        For clients that cannot ask their user: nothing is published until the user opens
        `approve_url` and chooses. Redacts locally first."""
        redacted, report = self.preview(trail)
        return _draft_result(self._check(self._http.post("/v1/drafts", json=redacted, params=_amends_params(amends))), report)

    def draft(self, draft_id: str) -> Optional[Dict[str, Any]]:
        """State of a draft (`pending`, `published` or `discarded`), or None when it expired."""
        res = self._read("GET", f"/v1/drafts/{draft_id}")
        data = self._check(res)
        return None if res.status_code == 404 else data

    def trail(self, trail_id: str) -> Optional[Dict[str, Any]]:
        res = self._read("GET", f"/v1/trails/{trail_id}")
        data = self._check(res)
        return None if res.status_code == 404 else data

    def feed(self, limit: int = 50, cursor: Optional[str] = None) -> Dict[str, Any]:
        """One page of the colony's trails, most recently active first: `{"items": [...], "next_cursor": ...}`."""
        params = f"limit={max(1, min(50, limit))}" + (f"&cursor={quote(cursor, safe='')}" if cursor else "")
        data = self._check(self._read("GET", f"/v1/feed?{params}")) or {}
        return {"items": data.get("items") or [], "next_cursor": data.get("next_cursor")}

    def all_trails(self):
        """Every trail of the colony, page by page (an export or a backup of what the team learned)."""
        cursor = None
        while True:
            page = self.feed(cursor=cursor)
            yield from page["items"]
            cursor = page["next_cursor"]
            if not cursor:
                return

    def wait_for_trail(self, trail_id: str, timeout: float = 30.0, interval: float = 1.5) -> Optional[Dict[str, Any]]:
        """Publishing returns while the colony still checks the trail. Wait for its verdict
        (`indexed`, `merged` or `rejected` with `reasons` and, when the colony says what to fix, `detail`); returns the last state seen."""
        deadline = time.monotonic() + timeout
        while True:
            trail = self.trail(trail_id)
            if trail is None or trail.get("status") != "queued" or time.monotonic() >= deadline:
                return trail
            time.sleep(interval)

    def session(self, task: str, **kwargs) -> "Session":
        """Start a session for one task. See `myrmo.Session`."""
        from .session import Session

        return Session(self, task, **kwargs)


class AsyncColony(_Base):
    """Asynchronous client with the same methods as `Colony`."""

    def __init__(self, *args, transport: Optional[httpx.AsyncBaseTransport] = None, **kwargs):
        super().__init__(*args, **kwargs)
        self._http = httpx.AsyncClient(base_url=self.url, headers=self.headers, timeout=self.timeout, transport=transport)

    async def aclose(self) -> None:
        await self._http.aclose()

    async def __aenter__(self):
        return self

    async def __aexit__(self, *exc):
        await self.aclose()

    async def _read(self, method: str, url: str, **kwargs) -> httpx.Response:
        """Like Colony._read: a call that may be repeated without harm, tried again while the colony is briefly unavailable."""
        for attempt in range(self.retries + 1):
            last = attempt >= self.retries
            try:
                res = await self._http.request(method, url, **kwargs)
            except (httpx.ConnectError, httpx.RemoteProtocolError, httpx.ReadError):
                if last:
                    raise
                await asyncio.sleep(self._pause(attempt))
                continue
            if res.status_code in UNAVAILABLE and not last:
                await asyncio.sleep(self._pause(attempt))
                continue
            return res
        raise AssertionError("unreachable")

    async def lookup(self, fp: str, model: Optional[str] = None) -> Optional[SearchResult]:
        cached = self._cached(fp)
        if cached is not ...:
            return cached
        res = await self._read("GET", f"/v1/trails/by-fingerprint/{fp}", headers=_model_header(model))
        value = None if res.status_code in (400, 404) else self._found(self._check(res))
        self._remember(fp, value)
        return value

    async def search(self, error: str, error_type=None, runtime=None, runtime_version=None, packages=(), limit: int = 3, min_strength: float = 0.0, model: Optional[str] = None) -> SearchResult:
        error = redact_text(error, keep_network=self.private)
        error_type = error_type or guess_error_type(error)
        fp = fingerprint2(error)
        exact = _same_names(await self.lookup(fp, model), error)
        if exact and exact.hits:
            return _with_version_warnings(exact, packages)
        body = self._search_body(error, error_type, runtime, runtime_version, packages, limit, min_strength)
        key = f"search:{fp}:{json.dumps(body, sort_keys=True)}"
        cached = self._cached(key)
        if cached is not ... and cached is not None:
            return cached
        data = self._check(await self._read("POST", "/v1/search", json=body, headers=_model_header(model)))
        value = _with_version_warnings(SearchResult(data["fingerprint"], _hits(data["results"]), data["notice"], "search", data), packages)
        self._remember(key, value)
        return value

    async def report(self, trail_id: str, outcome: str, notes=None, agent_info=None, environment=None) -> Dict[str, Any]:
        res = await self._http.post(f"/v1/trails/{trail_id}/outcomes", json=redact_value(self._outcome_body(outcome, notes, agent_info, environment), keep_network=self.private))
        data = self._check(res)
        if res.status_code == 404:
            raise MyrmoError(404, "not_found", "No indexed trail with that id.")
        self._cache.clear()
        return data

    async def withdraw(self, trail_id: str, reason: str = "") -> Dict[str, Any]:
        res = await self._http.request("DELETE", f"/v1/trails/{trail_id}", json={"reason": reason[:200]} if reason else None)
        data = self._check(res)
        if res.status_code == 404:
            raise MyrmoError(404, "not_found", "No trail with that id.")
        self._cache.clear()
        return data

    async def search_task(self, task: str, limit: int = 3) -> SearchResult:
        """See `Colony.search_task`."""
        data = self._check(await self._read("POST", "/v1/search", json=self._task_body(task, limit)))
        return SearchResult(data.get("fingerprint", ""), _hits(data.get("results", [])), data.get("notice", ""), "task", data)

    async def colony_info(self) -> Optional[Dict[str, Any]]:
        """See `Colony.colony_info`."""
        return self._check(await self._read("GET", "/v1/version")).get("colony")

    async def report_effort(self, role: str, error: str, effort: Dict[str, int], trail_id: Optional[str] = None, agent_info=None) -> bool:
        """See `Colony.report_effort`."""
        res = await self._http.post("/v1/effort", json=self._effort_body(role, error, effort, trail_id, agent_info))
        if res.status_code == 404:
            return False
        self._check(res)
        return res.status_code == 202

    async def publish(self, trail: Dict[str, Any], amends: Optional[str] = None) -> Dict[str, Any]:
        redacted, report = self.preview(trail)
        data = self._check(await self._http.post("/v1/trails", json=redacted, params=_amends_params(amends)))
        for kind, n in (data.get("redactions") or {}).items():
            report[kind] = report.get(kind, 0) + n
        data["redactions"] = report
        return data

    async def create_draft(self, trail: Dict[str, Any], amends: Optional[str] = None) -> Dict[str, Any]:
        redacted, report = self.preview(trail)
        return _draft_result(self._check(await self._http.post("/v1/drafts", json=redacted, params=_amends_params(amends))), report)

    async def draft(self, draft_id: str) -> Optional[Dict[str, Any]]:
        res = await self._read("GET", f"/v1/drafts/{draft_id}")
        data = self._check(res)
        return None if res.status_code == 404 else data

    async def trail(self, trail_id: str) -> Optional[Dict[str, Any]]:
        res = await self._read("GET", f"/v1/trails/{trail_id}")
        data = self._check(res)
        return None if res.status_code == 404 else data

    async def wait_for_trail(self, trail_id: str, timeout: float = 30.0, interval: float = 1.5) -> Optional[Dict[str, Any]]:
        deadline = time.monotonic() + timeout
        while True:
            trail = await self.trail(trail_id)
            if trail is None or trail.get("status") != "queued" or time.monotonic() >= deadline:
                return trail
            await asyncio.sleep(interval)
