// Hermes Agent: init adds the MCP server to each of its agents (profiles) through Hermes's own `hermes mcp add`, and with
// --worklog has the kit write its plugin into each agent and enables it with `hermes plugins enable`. The work log stays
// off in every agent until its person types /myrmo on in its chat. The hermes command is stood in for here: it writes
// what the real one writes (read in Hermes Agent 1.0.0).

import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { CLIENT_IDS, findHermes, hermesHasServer, hermesProfiles, hermesRoot, parseInitArgs, refreshFromKit, runInit } from "../dist/init.js";
import { VERSION } from "../dist/server.js";
import { HOOKS, KIT_COPY, fakeKit } from "./fake-kit.mjs";

const KEY = `myk_${"e".repeat(64)}`;
const KIT = fakeKit();
let saved;
beforeEach(() => { saved = process.env.MYRMO_CONFIG; });
afterEach(() => { if (saved === undefined) delete process.env.MYRMO_CONFIG; else process.env.MYRMO_CONFIG = saved; });

const CONFIG = "model:\n  provider: custom\n  default: Qwen4-35B-A3B\nplugins:\n  disabled:\n    - qqbot\n";

/** A machine with a Hermes home (HERMES_HOME, as in its container) and some named agents. */
function machine({ profiles = ["miki"], hermes = true } = {}) {
  const home = mkdtempSync(join(tmpdir(), "myrmo-hermes-"));
  const root = join(home, "data");
  if (hermes) {
    mkdirSync(root, { recursive: true });
    writeFileSync(join(root, "config.yaml"), CONFIG);
    for (const p of profiles) {
      mkdirSync(join(root, "profiles", p), { recursive: true });
      writeFileSync(join(root, "profiles", p, "config.yaml"), CONFIG);
    }
  }
  process.env.MYRMO_CONFIG = join(home, ".myrmo", "config.json");
  const out = [];
  const calls = [];
  // The hermes command: `mcp add` writes the server into that agent's config.yaml, `plugins enable` adds the plugin.
  const runner = (cmd, args, o) => {
    if (cmd === process.execPath) {
      const r = spawnSync(cmd, args, { env: o.env, encoding: "utf8" });
      calls.push({ cmd: "node", args });
      return { status: r.status, stdout: r.stdout, stderr: r.stderr };
    }
    calls.push({ cmd: "hermes", args, home: o.env.HERMES_HOME, input: o.input ?? "" });
    const file = join(o.env.HERMES_HOME, "config.yaml");
    if (args[0] === "mcp" && args[1] === "add") {
      // As argparse's nargs="*": one --env takes every value up to the next option, and a second --env replaces it.
      const from = args.lastIndexOf("--env", args.indexOf("--")) + 1;
      const env = args.slice(from, args.findIndex((a, i) => i >= from && a.startsWith("--")));
      const [command, ...rest] = args.slice(args.indexOf("--") + 1);
      const text = readFileSync(file, "utf8").replace(/^mcp_servers:\n(?:[ \t].*\n|\n)*/m, "");
      writeFileSync(file, `${text}mcp_servers:\n  myrmo:\n    command: ${command}\n    args:\n${rest.map((a) => `      - ${a}\n`).join("")}    env:\n${env.map((e) => `      ${e.replace("=", ": ")}\n`).join("")}    enabled: true\n`);
      return { status: 0, stdout: "✓ Saved 'myrmo'", stderr: "" };
    }
    if (args[0] === "plugins" && args[1] === "enable") return { status: 0, stdout: "✓ Plugin myrmo-worklog enabled.", stderr: "" };
    return { status: 1, stdout: "", stderr: "unknown" };
  };
  return { home, root, out, calls, log: (l) => out.push(l), env: { PATH: "/usr/bin", HERMES_HOME: root, MYRMO_HERMES_BIN: "/opt/hermes/bin/hermes", MYRMO_CONFIG: process.env.MYRMO_CONFIG }, runner };
}
const run = (m, extra = {}) => runInit({ clients: ["hermes"], dryRun: false, home: m.home, log: m.log, url: "https://myrmo.example.internal", key: KEY, private: true, hooksSource: HOOKS, kit: KIT, env: m.env, runCommand: m.runner, ...extra });
const yaml = (m, profile = null) => readFileSync(join(profile ? join(m.root, "profiles", profile) : m.root, "config.yaml"), "utf8");
const said = (m) => m.out.join("\n");

test("hermes is a client init knows", () => {
  assert.ok(CLIENT_IDS.includes("hermes"));
  const parsed = parseInitArgs(["--client", "hermes", "--hermes-profile", "default,miki", "--hermes-profile", "miki"]);
  assert.deepEqual(parsed.hermesProfiles, ["default", "miki"]);
  assert.match(parseInitArgs(["--hermes-profile"]), /--hermes-profile needs/);
});

test("Hermes's home is HERMES_HOME (or the home that holds the profile it names), else ~/.hermes; its agents are its profiles", () => {
  assert.equal(hermesRoot("/home/a", {}), join("/home/a", ".hermes"));
  assert.equal(hermesRoot("/home/a", { HERMES_HOME: "/opt/data" }), "/opt/data");
  assert.equal(hermesRoot("/home/a", { HERMES_HOME: "/opt/data/profiles/miki" }), "/opt/data");
  const m = machine({ profiles: ["miki", "trabajo"] });
  mkdirSync(join(m.root, "profiles", ".oculto"), { recursive: true });
  mkdirSync(join(m.root, "profiles", "vacio"), { recursive: true });
  assert.deepEqual(hermesProfiles(m.root).map((p) => p.name), ["default", "miki", "trabajo"]);
  assert.deepEqual(hermesProfiles(join(m.home, "nothing")), []);
  assert.equal(findHermes({ MYRMO_HERMES_BIN: "/x/hermes" }), "/x/hermes");
  assert.equal(findHermes({ PATH: "/nowhere" }), null);
});

test("the server goes into every agent through hermes mcp add, with this version and the settings file", () => {
  const m = machine();
  run(m);
  for (const profile of [null, "miki"]) {
    const text = yaml(m, profile);
    assert.ok(hermesHasServer(text, VERSION, process.env.MYRMO_CONFIG), profile ?? "default");
    assert.match(text, /^plugins:\n  disabled:\n    - qqbot/m, "the rest of the settings is Hermes's to keep");
  }
  const adds = m.calls.filter((c) => c.cmd === "hermes" && c.args[1] === "add");
  assert.deepEqual(adds.map((c) => c.home), [m.root, join(m.root, "profiles", "miki")]);
  assert.deepEqual(adds[0].args.slice(0, 5), ["mcp", "add", "myrmo", "--env", `MYRMO_CONFIG=${process.env.MYRMO_CONFIG}`]);
  assert.match(adds[0].input, /^Y\n/, "it answers Hermes's questions (replace, which tools)");
  assert.match(said(m), /Hermes Agent \(miki\): added the "myrmo" server/);
});

test("with the organisation's colony the server is told where the kit is, since Hermes runs it with another home", () => {
  const m = machine();
  run(m);
  for (const profile of [null, "miki"]) {
    assert.match(yaml(m, profile), new RegExp(`env:\\n      MYRMO_CONFIG: .*\\n      MYRMO_HOOK_STATE_DIR: ${join(m.home, ".myrmo").replaceAll("\\", "\\\\")}\\n`), profile ?? "default");
  }
  const elsewhere = machine({ profiles: [] });
  run(elsewhere, { env: { ...elsewhere.env, MYRMO_HOOK_STATE_DIR: "/srv/myrmo" } });
  assert.match(yaml(elsewhere), /MYRMO_HOOK_STATE_DIR: \/srv\/myrmo\n/, "a folder chosen for the kit is the one it gets");
  const open = machine({ profiles: [] });
  run(open, { private: false, key: undefined, url: undefined, kit: null });
  assert.match(yaml(open), /MYRMO_CONFIG: /);
  assert.doesNotMatch(yaml(open), /MYRMO_HOOK_STATE_DIR/, "the public colony has no kit");
});

test("an agent set up before without the kit's folder is told, not rewritten", () => {
  const m = machine({ profiles: [] });
  run(m);
  assert.doesNotMatch(said(m), /if it does not have the colony kit's tools/);
  const without = yaml(m).replace(/      MYRMO_HOOK_STATE_DIR: .*\n/, "");
  writeFileSync(join(m.root, "config.yaml"), without);
  m.calls.length = 0;
  run(m);
  assert.equal(yaml(m), without);
  assert.equal(m.calls.some((c) => c.args[1] === "add"), false);
  assert.match(said(m), /Hermes Agent \(default\): if it does not have the colony kit's tools \(myrmo_matters\), add MYRMO_HOOK_STATE_DIR: .*\.myrmo next to MYRMO_CONFIG/);
  assert.match(said(m), /Not for an agent that answers people from outside your organisation/);
});

test("with the organisation's colony the plugin goes in without --worklog: it looks tasks and failures up, and logs nothing until /myrmo on", () => {
  const m = machine();
  run(m);
  for (const dir of [m.root, join(m.root, "profiles", "miki")]) {
    assert.ok(existsSync(join(dir, "plugins", "myrmo-worklog", "plugin.yaml")), dir);
    assert.equal(existsSync(join(dir, "myrmo", "worklog.json")), false, "nothing is turned on");
  }
  assert.match(said(m), /each agent \(default, miki\) now gets what your organisation's colony knows about a new task and about a command that failed/);
  assert.match(said(m), /work log is OFF in every agent/);
});

test("without a kit and without --worklog, the server is added and init says how to get the plugin", () => {
  const m = machine({ profiles: [] });
  run(m, { kit: null });
  assert.ok(hermesHasServer(yaml(m), VERSION, process.env.MYRMO_CONFIG));
  assert.equal(existsSync(join(m.root, "plugins", "myrmo-worklog")), false);
  assert.match(said(m), /comes with the colony's kit: get it with `npx myrmo-mcp@latest kit`/);
});

test("a kit installed later brings up to date the hooks and the Hermes plugins init set up from the old one", () => {
  const m = machine({ profiles: ["miki", "otro"] });
  const hooks = join(m.home, ".myrmo", "hooks");
  const hook = join(hooks, "hermes-hook.mjs");
  assert.deepEqual(refreshFromKit({ kit: KIT, home: m.home, env: m.env, runCommand: m.runner }), [], "nothing set up: nothing to bring up to date");
  mkdirSync(hooks, { recursive: true });
  writeFileSync(join(hooks, "lookup.mjs"), "// the old kit's\n");
  writeFileSync(hook, "// the old kit's\n");
  const plugin = (dir, runs, config) => {
    mkdirSync(join(dir, "plugins", "myrmo-worklog"), { recursive: true });
    writeFileSync(join(dir, "plugins", "myrmo-worklog", "__init__.py"), `NODE = "/gone/bin/node"\nHOOK = ${JSON.stringify(runs)}\nCONFIG = ${config ? JSON.stringify(config) : "None"}\n`);
  };
  plugin(m.root, hook, "/data/home/.myrmo/config.json");
  plugin(join(m.root, "profiles", "miki"), hook, null);
  plugin(join(m.root, "profiles", "otro"), "/elsewhere/hermes-hook.mjs", null);
  const lines = refreshFromKit({ kit: KIT, home: m.home, env: m.env, runCommand: m.runner });
  assert.ok(readFileSync(join(hooks, "lookup.mjs"), "utf8").endsWith(`${KIT_COPY}\n`), "the kit's scripts replace the old ones");
  assert.equal(readFileSync(join(m.root, "plugins", "myrmo-worklog", "__init__.py"), "utf8").trim(), 'CONFIG = "/data/home/.myrmo/config.json"', "rewritten with the settings it had");
  const rewrites = m.calls.filter((c) => c.cmd === "node");
  assert.deepEqual(rewrites.map((c) => c.args.slice(0, 3)), [[hook, "--install-plugin", join(m.root, "plugins", "myrmo-worklog")], [hook, "--install-plugin", join(m.root, "profiles", "miki", "plugins", "myrmo-worklog")]]);
  assert.equal(rewrites[1].args.includes("--config"), false, "none given when it had none");
  assert.match(readFileSync(join(m.root, "profiles", "otro", "plugins", "myrmo-worklog", "__init__.py"), "utf8"), /\/elsewhere\//, "a plugin that runs other hooks is left alone");
  assert.match(lines.join("\n"), /Hooks: brought up to date with the kit 0\.0\.0-0123456789/);
  assert.match(lines.join("\n"), /Hermes Agent \(default\): plugin brought up to date/);
  assert.match(lines.join("\n"), /Hermes Agent \(miki\): plugin brought up to date/);
  assert.doesNotMatch(lines.join("\n"), /otro/);
  assert.deepEqual(refreshFromKit({ kit: { ...KIT, dev: true }, home: m.home, env: m.env, runCommand: m.runner }), [], "a kit in development is never copied over");
});

test("the plugin is brought up to date with the node it already names, so another node asks for no restart", () => {
  const m = machine({ profiles: [] });
  const hooks = join(m.home, ".myrmo", "hooks");
  const hook = join(hooks, "hermes-hook.mjs");
  mkdirSync(hooks, { recursive: true });
  writeFileSync(hook, "// the old kit's\n");
  const node = join(m.home, "node");
  writeFileSync(node, "");
  const dir = join(m.root, "plugins", "myrmo-worklog");
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "__init__.py"), `NODE = ${JSON.stringify(node)}\nHOOK = ${JSON.stringify(hook)}\nCONFIG = None\n`);
  // As the kit's writer: the plugin names the node that runs it, and changed says whether that made a difference.
  let works = true;
  const used = [];
  const runCommand = (cmd) => {
    used.push(cmd);
    return cmd === node && !works ? { status: 1, stdout: "", stderr: "cannot run" } : { status: 0, stdout: JSON.stringify({ changed: cmd !== node }), stderr: "" };
  };
  const refresh = () => refreshFromKit({ kit: KIT, home: m.home, env: m.env, runCommand }).join("\n");
  assert.doesNotMatch(refresh(), /restart/, "the same plugin: nothing to restart");
  assert.deepEqual(used.splice(0), [node]);
  works = false;
  assert.match(refresh(), /Hermes Agent \(default\): plugin brought up to date; restart Hermes/, "a node that no longer runs is replaced with this one");
  assert.deepEqual(used, [node, process.execPath]);
});

test("an agent that already runs this version is left alone; an older one is replaced", () => {
  const m = machine({ profiles: [] });
  run(m);
  const adds = () => m.calls.filter((c) => c.cmd === "hermes" && c.args[1] === "add").length;
  const before = adds();
  run(m);
  assert.equal(adds(), before, "the server is not added again");
  assert.match(said(m), /Hermes Agent \(default\): already set up/);
  writeFileSync(join(m.root, "config.yaml"), `${CONFIG}mcp_servers:\n  myrmo:\n    command: npx\n    args:\n      - -y\n      - myrmo-mcp@0.39.1\n    env:\n      MYRMO_CONFIG: /opt/data/myrmo/config.json\n`);
  run(m);
  assert.ok(hermesHasServer(yaml(m), VERSION, process.env.MYRMO_CONFIG));
  assert.doesNotMatch(yaml(m), /0\.39\.1/);
});

test("a test's home never takes the HERMES_HOME this process inherited: the person's real agents are left alone", () => {
  // As when an agent runs these tests inside Hermes: its HERMES_HOME is in the environment, and init is called with a
  // throwaway home and no environment of its own (as the Cline, Gemini and setup tests do).
  const real = machine({ profiles: ["bambi"] });
  const before = { root: yaml(real), bambi: yaml(real, "bambi") };
  const savedHome = process.env.HERMES_HOME;
  process.env.HERMES_HOME = join(real.root, "profiles", "bambi");
  try {
    const m = machine({ hermes: false });
    runInit({ clients: [], dryRun: false, home: m.home, log: m.log, url: "https://myrmo.example.internal", key: KEY, private: true, hooksSource: HOOKS, kit: KIT, worklog: true, runCommand: m.runner });
    assert.deepEqual(m.calls, [], "neither hermes nor the kit's plugin writer ran");
    for (const dir of [real.root, join(real.root, "profiles", "bambi")]) {
      assert.equal(existsSync(join(dir, "plugins", "myrmo-worklog")), false, `no plugin written into ${dir}`);
    }
    assert.deepEqual({ root: yaml(real), bambi: yaml(real, "bambi") }, before, "their config.yaml files are untouched");
  } finally {
    if (savedHome === undefined) delete process.env.HERMES_HOME;
    else process.env.HERMES_HOME = savedHome;
  }
});

test("--worklog: the kit writes its plugin into each agent, Hermes enables it, and every agent starts off", () => {
  const m = machine();
  run(m, { worklog: true });
  for (const dir of [m.root, join(m.root, "profiles", "miki")]) {
    const plugin = join(dir, "plugins", "myrmo-worklog");
    assert.ok(existsSync(join(plugin, "plugin.yaml")), dir);
    assert.equal(readFileSync(join(plugin, "__init__.py"), "utf8").trim(), `CONFIG = ${JSON.stringify(process.env.MYRMO_CONFIG)}`, "it knows the settings init used");
    assert.equal(existsSync(join(dir, "myrmo", "worklog.json")), false, "nothing is turned on");
  }
  const installs = m.calls.filter((c) => c.cmd === "node");
  assert.equal(installs.length, 2);
  assert.equal(installs[0].args[0], join(m.home, ".myrmo", "hooks", "hermes-hook.mjs"), "the kit's copy, next to the other hooks");
  const enables = m.calls.filter((c) => c.cmd === "hermes" && c.args[0] === "plugins");
  assert.deepEqual(enables.map((c) => c.args), [["plugins", "enable", "myrmo-worklog", "--no-allow-tool-override"], ["plugins", "enable", "myrmo-worklog", "--no-allow-tool-override"]]);
  assert.deepEqual(enables.map((c) => c.home), [m.root, join(m.root, "profiles", "miki")]);
  assert.match(said(m), /work log is OFF in every agent \(default, miki\) until its person types \/myrmo on/);
});

test("--hermes-profile sets up only those agents, and names the ones there are when one is not", () => {
  const m = machine({ profiles: ["miki", "trabajo"] });
  run(m, { worklog: true, hermesProfiles: ["trabajo", "nadie"] });
  assert.ok(existsSync(join(m.root, "profiles", "trabajo", "plugins", "myrmo-worklog", "plugin.yaml")));
  assert.equal(existsSync(join(m.root, "plugins", "myrmo-worklog")), false);
  assert.equal(existsSync(join(m.root, "profiles", "miki", "plugins", "myrmo-worklog")), false);
  assert.doesNotMatch(yaml(m), /myrmo-mcp/);
  assert.match(said(m), /no agent \(profile\) called nadie; there are: default, miki, trabajo/);
});

test("without a kit, the work log part says where it comes from; the server is still added", () => {
  const m = machine({ profiles: [] });
  run(m, { worklog: true, kit: null });
  assert.ok(hermesHasServer(yaml(m), VERSION, process.env.MYRMO_CONFIG));
  assert.equal(existsSync(join(m.root, "plugins", "myrmo-worklog")), false);
  assert.match(said(m), /Hermes Agent: the work log comes with the kit/);
});

test("the work log needs the organisation's colony: with the public one there is no plugin", () => {
  const m = machine({ profiles: [] });
  run(m, { worklog: true, url: undefined, key: undefined, private: false });
  assert.ok(hermesHasServer(yaml(m), VERSION, process.env.MYRMO_CONFIG));
  assert.equal(m.calls.some((c) => c.args.includes("plugins")), false);
});

test("with no hermes command it writes the plugin and says what to run", () => {
  const m = machine({ profiles: [] });
  run(m, { worklog: true, env: { ...m.env, MYRMO_HERMES_BIN: "", PATH: "/nowhere" } });
  assert.doesNotMatch(yaml(m), /myrmo-mcp/);
  assert.ok(existsSync(join(m.root, "plugins", "myrmo-worklog", "plugin.yaml")));
  assert.ok(said(m).includes(`no "hermes" command found; run: HERMES_HOME=${m.root} hermes mcp add myrmo`));
  assert.ok(said(m).includes(`enable it with: HERMES_HOME=${m.root} hermes plugins enable myrmo-worklog`));
});

test("--dry-run runs nothing and writes nothing", () => {
  const m = machine();
  run(m, { worklog: true, dryRun: true });
  assert.equal(m.calls.length, 0);
  assert.doesNotMatch(yaml(m), /myrmo-mcp/);
  assert.equal(existsSync(join(m.root, "plugins")), false);
  assert.match(said(m), /would run: HERMES_HOME=.* hermes mcp add myrmo/);
});

test("a machine without Hermes is skipped quietly, unless it was asked for", () => {
  const quiet = machine({ hermes: false });
  runInit({ clients: [], dryRun: false, home: quiet.home, log: quiet.log, hooksSource: HOOKS, env: quiet.env, runCommand: quiet.runner, rules: false });
  assert.doesNotMatch(said(quiet), /Hermes/);
  const asked = machine({ hermes: false });
  run(asked);
  assert.match(said(asked), /Hermes Agent: no Hermes home at/);
});

test("--client cursor leaves Hermes alone", () => {
  const m = machine();
  run(m, { clients: ["cursor"], worklog: true });
  assert.equal(m.calls.length, 0);
  assert.doesNotMatch(yaml(m), /myrmo-mcp/);
});
