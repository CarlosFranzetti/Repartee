// One command for every check: builds to a scratch file, runs each test in order, prints a pass/fail table, exits non-zero on any failure.
// usage: node tests/all.mjs [--keep]      (--keep leaves the scratch folder; it is removed otherwise)
import { spawnSync } from "child_process";
import fs from "fs";
import os from "os";
import path from "path";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "repartee-all-"));
const game = path.join(tmp, "game.html");
const N = (...a) => ["node", ...a];
const steps = [
  ["build", N("tools/build.mjs", "--out", game)],
  ["smoke", N("tests/run.mjs", "smoke", "--page", game)],
  ["full", N("tests/full.mjs", "--page", game)],
  ...[["act1", 1], ["act2", 2], ["act2alt", 2], ["act3", 3], ["act3alt", 3], ["act4", 4], ["act4fail", 4], ["act5", 5], ["act5alt", 5]]
    .map(([k, a]) => ["walk " + k, N("tests/run.mjs", "walk", k, "--act", String(a), "--page", game)]),
  ["saveload", N("tests/saveload.mjs", "--page", game)],
  ["regress", N("tests/regress.mjs", "--page", game)],
  ["styles", N("tests/styles.mjs", "--page", game)],
  ["contrast", N("tests/contrast.mjs", "--page", game)],
  ["perf", N("tests/perf.mjs", "--page", game)],
  ["csp", N("tests/csp.mjs", "--page", game)],
  ["browser ui,audio,stream", N("tests/browser.mjs", "--page", game, "--out", path.join(tmp, "qa"), "--only", "ui,audio,stream")],
];
const rows = [];
for (const [name, cmd] of steps) {
  const t0 = Date.now();
  const r = spawnSync(cmd[0], cmd.slice(1), { cwd: root, encoding: "utf8", maxBuffer: 1 << 28 });
  const out = (r.stdout || "") + (r.stderr || "");
  let ok = r.status === 0;
  if (name.startsWith("browser")) ok = ok && /\b0 bug\b/.test(out);   // browser.mjs exits 0 even with bugs: read its summary line
  rows.push([name, ok, ((Date.now() - t0) / 1000).toFixed(1) + "s"]);
  console.log((ok ? "ok   " : "FAIL ") + name);
  if (!ok) console.log(out.split("\n").slice(-25).join("\n"));
}
if (!process.argv.includes("--keep")) fs.rmSync(tmp, { recursive: true, force: true });
const w = Math.max(...rows.map(r => r[0].length));
console.log("\n" + "check".padEnd(w) + "  result  time");
rows.forEach(([n, ok, t]) => console.log(n.padEnd(w) + "  " + (ok ? "PASS  " : "FAIL  ") + "  " + t));
const bad = rows.filter(r => !r[1]).length;
console.log(bad ? bad + " of " + rows.length + " FAILED" : "ALL " + rows.length + " PASS");
process.exitCode = bad ? 1 : 0;
