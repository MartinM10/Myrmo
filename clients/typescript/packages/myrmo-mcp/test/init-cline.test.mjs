// The work log for Cline: `init --worklog` puts the hooks Cline runs in ~/Documents/Cline/Hooks, with an absolute node,
// and never over a hook the person wrote.

import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { CLIENT_IDS, CLINE_HOOK_EVENTS, HOOK_SCRIPTS, clineInstalled, clineMcpFile, clineWrapper, parseInitArgs, runInit, serverEntry, targets } from "../dist/init.js";
import { HOOKS, KIT_COPY, fakeKit } from "./fake-kit.mjs";

const KEY = `myk_${"d".repeat(64)}`;
const KIT = fakeKit();
let saved;
beforeEach(() => { saved = process.env.MYRMO_CONFIG; });
afterEach(() => { if (saved === undefined) delete process.env.MYRMO_CONFIG; else process.env.MYRMO_CONFIG = saved; });

function machine({ cline = true } = {}) {
  const home = mkdtempSync(join(tmpdir(), "myrmo-cline-"));
  if (cline) mkdirSync(join(home, ".cline", "data"), { recursive: true });
  process.env.MYRMO_CONFIG = join(home, ".myrmo", "config.json");
  const out = [];
  return { home, out, log: (l) => out.push(l) };
}
/** The file Cline runs for an event: named after it, with .ps1 on Windows. */
const hookFile = (home, event) => join(home, "Documents", "Cline", "Hooks", process.platform === "win32" ? `${event}.ps1` : event);
const run = (m, extra = {}) => runInit({ clients: [], dryRun: false, home: m.home, log: m.log, url: "https://myrmo.example.internal", key: KEY, private: true, hooksSource: HOOKS, kit: KIT, ...extra });

test("--worklog is an option, and the Cline hook script is not in this package: it comes with the colony kit", () => {
  assert.equal(parseInitArgs(["--worklog"]).worklog, true);
  assert.ok(!HOOK_SCRIPTS.includes("cline-hook.mjs"));
  assert.equal(existsSync(join(HOOKS, "cline-hook.mjs")), false, "dist/hooks does not carry it");
});

test("without a kit, --worklog says where the work log comes from and installs nothing for Cline", () => {
  const m = machine();
  run(m, { worklog: true, kit: null });
  assert.equal(existsSync(join(m.home, "Documents", "Cline", "Hooks")), false);
  assert.equal(existsSync(join(m.home, ".myrmo", "hooks", "cline-hook.mjs")), false);
  assert.match(m.out.join("\n"), /Cline: the work log comes with the kit your organisation's colony serves, and no kit is installed here; get it with `npx myrmo-mcp@latest kit`/);
});

test("Cline is found by its folders or its VS Code extension", () => {
  assert.equal(clineInstalled(machine({ cline: false }).home), false);
  assert.equal(clineInstalled(machine().home), true);
  const ext = machine({ cline: false });
  mkdirSync(join(ext.home, ".vscode-server", "extensions", "saoudrizwan.claude-dev-4.1.26"), { recursive: true });
  assert.equal(clineInstalled(ext.home), true);
});

test("without --worklog nothing is installed and the person is told how", () => {
  const m = machine();
  run(m);
  assert.equal(existsSync(join(m.home, "Documents", "Cline", "Hooks")), false);
  assert.match(m.out.join("\n"), /--worklog/);
  assert.doesNotMatch(m.out.join("\n"), /\/\/privado/, "no work log: nothing to keep a session out of");
});

test("turning the work log on says how to keep a session out of it", () => {
  const m = machine();
  run(m, { worklog: true });
  assert.match(m.out.join("\n"), /\/\/(privado|private).*\/\/(compartir|share).*worklog-paused/);
});

test("with --worklog the hooks are written, executable, with an absolute node and the work log switched on", () => {
  const m = machine();
  run(m, { worklog: true });
  const dir = join(m.home, "Documents", "Cline", "Hooks");
  for (const event of CLINE_HOOK_EVENTS) {
    const file = hookFile(m.home, event);
    assert.ok(existsSync(file), event);
    if (process.platform !== "win32") assert.ok(statSync(file).mode & 0o100, `${event} is executable`);
    const text = readFileSync(file, "utf8");
    assert.match(text, /MYRMO_WORKLOG( = '|=)1/);
    assert.ok(text.includes(process.execPath), "absolute node");
    assert.ok(text.includes(join(m.home, ".myrmo", "hooks", "cline-hook.mjs")));
  }
  assert.ok(existsSync(join(m.home, ".myrmo", "hooks", "cline-hook.mjs")));
  // The kit's whole set, its own copies of the shared modules included: never a mix with the package's.
  assert.ok(readFileSync(join(m.home, ".myrmo", "hooks", "lookup.mjs"), "utf8").includes(KIT_COPY));
  assert.equal(existsSync(join(m.home, ".myrmo", "hooks", "mcp-tools.mjs")), true);
  // The installation's version is written next to the hooks, so the hooks can report it to the colony.
  assert.ok(existsSync(join(m.home, ".myrmo", "version.txt")), "version.txt is written");
  assert.match(readFileSync(join(m.home, ".myrmo", "version.txt"), "utf8"), /^\d+\.\d+\.\d+/);
});

test("running it again changes nothing, and a hook of the person's own is left alone", () => {
  const m = machine();
  const dir = join(m.home, "Documents", "Cline", "Hooks");
  mkdirSync(dir, { recursive: true });
  writeFileSync(hookFile(m.home, "TaskComplete"), "#!/bin/sh\necho mine\n");
  run(m, { worklog: true });
  assert.equal(readFileSync(hookFile(m.home, "TaskComplete"), "utf8"), "#!/bin/sh\necho mine\n");
  assert.match(m.out.join("\n"), /TaskComplete.*hooks of your own/);
  const before = readFileSync(hookFile(m.home, "PostToolUse"), "utf8");
  run(m, { worklog: true });
  assert.equal(readFileSync(hookFile(m.home, "PostToolUse"), "utf8"), before);
});

test("--dry-run writes nothing", () => {
  const m = machine();
  run(m, { worklog: true, dryRun: true });
  assert.equal(existsSync(join(m.home, "Documents", "Cline", "Hooks")), false);
  assert.equal(existsSync(join(m.home, ".myrmo", "hooks", "cline-hook.mjs")), false);
});

test("without a private colony there is no work log", () => {
  const m = machine();
  runInit({ clients: [], dryRun: false, home: m.home, log: m.log, hooksSource: HOOKS, kit: KIT, worklog: true });
  assert.equal(existsSync(join(m.home, "Documents", "Cline", "Hooks")), false);
});

test("the wrapper quotes paths with spaces and has a Windows form", () => {
  assert.match(clineWrapper("/opt/my node/bin/node", "/home/a b/.myrmo/hooks/cline-hook.mjs", "linux"), /exec '\/opt\/my node\/bin\/node' '\/home\/a b\/.myrmo\/hooks\/cline-hook.mjs'/);
  const win = clineWrapper("C:\\Program Files\\nodejs\\node.exe", "C:\\Users\\a\\.myrmo\\hooks\\cline-hook.mjs", "win32");
  assert.match(win, /\$env:MYRMO_WORKLOG = '1'/);
  assert.match(win, /\$input \| &/);
});

test("running init again for the same colony keeps its key and publish choice", () => {
  const m = machine();
  run(m, { publish: "ask" });
  runInit({ clients: [], dryRun: false, home: m.home, log: m.log, url: "https://myrmo.example.internal/", private: true, hooksSource: HOOKS, kit: KIT, worklog: true });
  const saved = JSON.parse(readFileSync(process.env.MYRMO_CONFIG, "utf8")).colony;
  assert.equal(saved.api_key, KEY);
  assert.equal(saved.publish, "ask");
  assert.ok(existsSync(hookFile(m.home, "TaskComplete")));
});

test("another colony's url does not inherit the saved key", () => {
  const m = machine();
  run(m);
  runInit({ clients: [], dryRun: false, home: m.home, log: m.log, url: "https://other.example.internal", hooksSource: HOOKS });
  assert.equal(JSON.parse(readFileSync(process.env.MYRMO_CONFIG, "utf8")).colony.api_key, undefined);
});

test("init --worklog alone uses the colony already saved, and refuses without one", () => {
  const m = machine();
  run(m);
  runInit({ clients: [], dryRun: false, home: m.home, log: m.log, hooksSource: HOOKS, kit: KIT, worklog: true });
  assert.ok(existsSync(hookFile(m.home, "UserPromptSubmit")));
  const bare = machine();
  runInit({ clients: [], dryRun: false, home: bare.home, log: bare.log, hooksSource: HOOKS, kit: KIT, worklog: true });
  assert.equal(existsSync(join(bare.home, "Documents", "Cline", "Hooks")), false);
  assert.match(bare.out.join("\n"), /needs your organisation's colony/);
});

const withClaude = (m, settings) => {
  mkdirSync(join(m.home, ".claude", "plugins"), { recursive: true });
  writeFileSync(join(m.home, ".claude", "plugins", "installed_plugins.json"), JSON.stringify({ plugins: { "myrmo@myrmo": [{}] } }));
  if (settings !== undefined) writeFileSync(join(m.home, ".claude", "settings.json"), settings);
};

test("--worklog turns the work log on for Claude Code in its settings, keeping a copy and the rest of the file", () => {
  const m = machine();
  withClaude(m, JSON.stringify({ model: "x", env: { OTHER: "1" } }));
  run(m, { worklog: true });
  const s = JSON.parse(readFileSync(join(m.home, ".claude", "settings.json"), "utf8"));
  assert.equal(s.env.MYRMO_WORKLOG, "1");
  assert.equal(s.env.OTHER, "1");
  assert.equal(s.model, "x");
  assert.ok(existsSync(join(m.home, ".claude", "settings.json.before-myrmo-worklog")));
  assert.match(m.out.join("\n"), /Claude Code: turned the work log on/);
});

test("Claude Code is left alone with a work log hook of its own, with a broken settings file, or without --worklog", () => {
  const hooked = machine();
  const hookText = JSON.stringify({ hooks: { Stop: [{ hooks: [{ type: "command", command: "MYRMO_WORKLOG=1 node /x/worklog-hook.mjs" }] }] } });
  withClaude(hooked, hookText);
  run(hooked, { worklog: true });
  assert.equal(readFileSync(join(hooked.home, ".claude", "settings.json"), "utf8"), hookText);
  assert.match(hooked.out.join("\n"), /its own hook/);
  const broken = machine();
  withClaude(broken, "{ not json");
  run(broken, { worklog: true });
  assert.equal(readFileSync(join(broken.home, ".claude", "settings.json"), "utf8"), "{ not json");
  const plain = machine();
  withClaude(plain, "{}");
  run(plain);
  assert.equal(readFileSync(join(plain.home, ".claude", "settings.json"), "utf8"), "{}");
});

// The MCP server entry: `init` also configures Cline, whose settings live in its own data folder (~/.cline/data),
// not in the editor's profile; the current Cline (4.1.21+) does not read the old globalStorage file at all.
test("Cline is a client init knows, and its MCP file is the one the current Cline reads", () => {
  assert.ok(CLIENT_IDS.includes("cline"));
  assert.equal(parseInitArgs(["--client", "cline"]).clients.includes("cline"), true);
  const m = machine();
  const t = targets(m.home).find((x) => x.id === "cline");
  assert.equal(t.file, join(m.home, ".cline", "data", "settings", "cline_mcp_settings.json"));
  assert.equal(t.marker, join(m.home, ".cline"));
  // Cline resolves the file itself, so init has to follow the same rules: an explicit path wins, and so does another data dir.
  assert.equal(clineMcpFile(m.home, { CLINE_MCP_SETTINGS_PATH: " /tmp/custom.json " }), "/tmp/custom.json");
  assert.equal(clineMcpFile(m.home, { CLINE_DATA_DIR: "/srv/cline" }), join("/srv/cline", "settings", "cline_mcp_settings.json"));
  assert.equal(clineMcpFile(m.home, { CLINE_DATA_DIR: "/srv/cline", CLINE_MCP_SETTINGS_PATH: "/tmp/custom.json" }), "/tmp/custom.json");
  // CLINE_DIR moves the whole ~/.cline folder (Cline's resolveDataDirFromEnv), and CLINE_DATA_DIR still wins over it.
  assert.equal(clineMcpFile(m.home, { CLINE_DIR: "/opt/cline" }), join("/opt/cline", "data", "settings", "cline_mcp_settings.json"));
  assert.equal(clineMcpFile(m.home, { CLINE_DIR: "/opt/cline", CLINE_DATA_DIR: "/srv/cline" }), join("/srv/cline", "settings", "cline_mcp_settings.json"));
});

test("init adds the myrmo server to Cline's MCP settings, keeps what is there, and twice changes nothing", () => {
  const m = machine();
  const file = join(m.home, ".cline", "data", "settings", "cline_mcp_settings.json");
  mkdirSync(join(m.home, ".cline", "data", "settings"), { recursive: true });
  writeFileSync(file, JSON.stringify({ mcpServers: { other: { command: "k", args: [] } }, autoApprove: ["x"] }));
  const res = run(m, { clients: ["cline"] });
  assert.ok(res.configured.includes("Cline"), m.out.join("\n"));
  const doc = JSON.parse(readFileSync(file, "utf8"));
  assert.deepEqual(doc.mcpServers.other, { command: "k", args: [] }, "the rest of the file stays");
  assert.deepEqual(doc.mcpServers.myrmo, serverEntry(process.platform));
  assert.deepEqual(doc.autoApprove, ["x"]);
  run(m, { clients: ["cline"] });
  assert.match(m.out.join("\n"), /Cline: already set up/);
});

test("a machine without Cline is left alone unless --client cline asks for it", () => {
  const m = machine({ cline: false });
  run(m);
  assert.equal(existsSync(join(m.home, ".cline")), false, "auto-detection does not create Cline's folders");
  const res = run(m, { clients: ["cline"] });
  assert.ok(res.configured.includes("Cline"));
  assert.equal(existsSync(join(m.home, ".cline", "data", "settings", "cline_mcp_settings.json")), true);
});
