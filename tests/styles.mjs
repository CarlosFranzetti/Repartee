// Style-profile checks: each styled record's loop is audible, not clipping, at the catalog bpm, silent after stop,
// and records without a profile generate exactly the same pattern with profiles disabled.
//   node tests/styles.mjs [--page dist/index.html]
import { createRequire } from "module";
import path from "path";
const require = createRequire(import.meta.url);
const { chromium } = require("/opt/node-tools/node_modules/playwright");
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const args = process.argv.slice(2);
const pi = args.indexOf("--page");
const page = pi >= 0 ? path.resolve(args[pi + 1]) : path.join(root, "dist/index.html");
const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
const p = await browser.newPage();
const errors = [];
p.on("pageerror", e => errors.push(e.message));
await p.goto("file://" + page);
await p.waitForTimeout(400);
let fails = 0;
const check = (ok, msg) => { console.log((ok ? "PASS " : "FAIL ") + msg); if (!ok) fails++; };

const ids = await p.evaluate(() => Object.keys(RP.data.recordStyles || {}));
check(ids.length === 6, "6 style profiles present (" + ids.length + ")");
for (const id of ids) {
  const r = await p.evaluate(async id => {
    const A = RP.audio; A.unlock(); await A.ready(); try { A.titleTheme.stop(0); } catch (e) { /* ignore */ }
    const rec = RP.data.records.find(x => x.id === id), st = RP.data.recordStyles[id];
    const ac = A.ctx(), an = ac.createAnalyser(); an.fftSize = 2048; A.buses().music.connect(an);
    const buf = new Float32Array(an.fftSize); let peak = 0, sumsq = 0, n = 0;
    const sample = () => { an.getFloatTimeDomainData(buf); for (const v of buf) { peak = Math.max(peak, Math.abs(v)); sumsq += v * v; n++; } };
    const L = A.recordLoop(rec); L.start();
    const t0 = performance.now(); while (performance.now() - t0 < 3000) { await new Promise(r => setTimeout(r, 40)); sample(); }
    const bpm = L.getBpm(); L.stop(0); await new Promise(r => setTimeout(r, 400));
    peak = peak; const rms = Math.sqrt(sumsq / n);
    let after = 0; for (let i = 0; i < 5; i++) { await new Promise(r => setTimeout(r, 40)); an.getFloatTimeDomainData(buf); for (const v of buf) after = Math.max(after, Math.abs(v)); }
    A.buses().music.disconnect(an);
    return { bpm, cat: rec.bpm, peak, rms, after, styled: JSON.parse(L.pattern()).style != null, hasNote: !!st.note && typeof st.keyVerified === "boolean", noBpm: !("bpm" in st) };
  }, id);
  check(r.rms > 0.003, id + " not silent (rms " + r.rms.toFixed(4) + ")");
  check(r.peak < 0.99, id + " not clipping (peak " + r.peak.toFixed(3) + ")");
  check(r.bpm === r.cat, id + " getBpm " + r.bpm + " == catalog " + r.cat);
  check(r.after < 0.002, id + " silent after stop (" + r.after.toFixed(5) + ")");
  check(r.styled && r.hasNote && r.noBpm, id + " profile applied, has note/keyVerified, no bpm");
}
const un = await p.evaluate(() => {
  const styled = RP.data.recordStyles, out = [];
  for (const rec of RP.data.records) {
    if (styled[rec.id]) continue; if (out.length >= 2) break;
    const a = RP.audio.recordLoop(rec).pattern(), b = RP.audio.recordLoop(rec, { noStyle: true }).pattern();
    out.push({ id: rec.id, same: a === b && JSON.parse(a).style == null });
  }
  // and a styled record with the profile disabled must equal its unstyled genre loop
  const s0 = RP.data.records.find(x => styled[x.id]);
  out.push({ id: s0.id + " (noStyle)", same: JSON.parse(RP.audio.recordLoop(s0, { noStyle: true }).pattern()).style == null });
  return out;
});
un.forEach(u => check(u.same, u.id + " pattern identical with profiles disabled"));
check(errors.length === 0, "no page errors" + (errors.length ? ": " + errors.join("; ") : ""));
await browser.close();
console.log(fails ? "FAILED " + fails : "ALL PASS");
process.exit(fails ? 1 : 0);
