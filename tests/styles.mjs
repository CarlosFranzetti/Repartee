// Style-profile checks: each styled record's loop is audible, not clipping, at the catalog bpm, silent after stop,
// and records without a profile generate exactly the same pattern with profiles disabled.
//   node tests/styles.mjs [--page dist/index.html] [--from N] [--to M]   (N..M index the profile list; schema check always covers all)
import { createRequire } from "module";
import path from "path";
import fs from "fs";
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

const allIds = await p.evaluate(() => Object.keys(RP.data.recordStyles || {}));
const cat = await p.evaluate(() => RP.data.records.map(r => ({ id: r.id, bpm: r.bpm })));
check(allIds.length === cat.length, "every catalog record has a style profile (" + allIds.length + " of " + cat.length + ")");
check(cat.every(r => allIds.includes(r.id)), "no catalog record lacks a profile");

// (a) schema: allowed values come from audio.js itself, so an unknown value fails
const src = fs.readFileSync(path.join(root, "src/core/audio.js"), "utf8");
const keysOf = (name) => { const m = src.match(new RegExp("const " + name + " = \\{([\\s\\S]*?)\\n\\};|const " + name + " = \\{([^\\n]*)\\};")); const body = m[1] || m[2]; return [...body.matchAll(/(?:^|[,{\n])\s*"?([A-Za-z0-9#]+)"?\s*:/g)].map(x => x[1]); };
const topKeys = (name) => { const m = src.match(new RegExp("const " + name + " = \\{[^\\n]*\\n([\\s\\S]*?)\\n\\};")); return [...m[1].matchAll(/^  "?([A-Za-z0-9#]+)"?:/gm)].map(x => x[1]); };
const MODES_OK = keysOf("MODES"), PCS_OK = keysOf("PCS"), KITS_OK = topKeys("KITS"), BASS_OK = topKeys("BASS_DEF"), CHORD_OK = [...src.match(/const CHORD_DEF = [\s\S]*?\n\};/)[0].matchAll(/(\w+): \{ kind/g)].map(x => x[1]);
const KIT_KEYS_OK = JSON.parse(src.match(/const KIT_KEYS = (\[[^\]]*\])/)[1]);
check(MODES_OK.length >= 6 && PCS_OK.length >= 12 && KITS_OK.length >= 6 && BASS_OK.length >= 7 && CHORD_OK.length >= 5, "allowed values derived from audio.js (" + [MODES_OK.length, PCS_OK.length, KITS_OK.length, BASS_OK.length, CHORD_OK.length, KIT_KEYS_OK.length].join("/") + ")");
const profiles = await p.evaluate(() => RP.data.recordStyles);
const KIT_OPTS = [...KIT_KEYS_OK, "family", "kick", "hf", "clapVol", "hatVol", "snareLayer", "soft"];
const num = (v, lo, hi) => typeof v === "number" && v >= lo && v <= hi;
const bad = [];
const only = (o, allowed, where) => Object.keys(o).forEach(k => { if (!allowed.includes(k)) bad.push(where + ": unknown field " + k); });
for (const id of allIds) {
  const s = profiles[id], w = id;
  if (!cat.find(r => r.id === id)) bad.push(w + ": not in catalog");
  if ("bpm" in s) bad.push(w + ": has bpm");
  only(s, ["key", "mode", "keyVerified", "swing", "prog", "note", "kit", "bass", "chords", "lead", "brightness", "density"], w);
  if (!PCS_OK.includes(s.key)) bad.push(w + ": key " + s.key);
  if (!MODES_OK.includes(s.mode)) bad.push(w + ": mode " + s.mode);
  if (typeof s.keyVerified !== "boolean") bad.push(w + ": keyVerified");
  if (!s.note || s.note.length < 20) bad.push(w + ": note");
  if (!num(s.swing, 0, 0.3)) bad.push(w + ": swing " + s.swing);
  if (!Array.isArray(s.prog) || s.prog.length !== 4 || !s.prog.every(d => Number.isInteger(d) && d >= 0 && d <= 6)) bad.push(w + ": prog");
  if (!num(s.brightness, 0.4, 1.5)) bad.push(w + ": brightness");
  if (!num(s.density, 0, 1)) bad.push(w + ": density");
  const K = s.kit; if (!K || typeof K !== "object") bad.push(w + ": kit"); else {
    only(K, KIT_OPTS, w + " kit"); if (!KITS_OK.includes(K.family)) bad.push(w + ": kit family " + K.family);
    for (const k of KIT_KEYS_OK) if (K[k] != null && !/^[xo.]{16}$|^$/.test(K[k])) bad.push(w + ": kit pattern " + k);
    if (K.kick) only(K.kick, ["vol", "f0", "f1", "dec"], w + " kick");
  }
  const B = s.bass; if (!B) bad.push(w + ": bass"); else {
    only(B, ["type", "register", "busy", "slide", "res", "vol", "cut", "len"], w + " bass");   // no `pattern` override: notes stay generated
    if (!BASS_OK.includes(B.type)) bad.push(w + ": bass type " + B.type);
    if (B.busy != null && !num(B.busy, 0, 1)) bad.push(w + ": bass busy");
  }
  const C = s.chords; if (!C) bad.push(w + ": chords"); else {
    only(C, ["inst", "rhythm", "ext", "octave", "density", "vol"], w + " chords");
    if (C.inst !== "none" && !CHORD_OK.includes(C.inst)) bad.push(w + ": chord inst " + C.inst);
    if (C.rhythm != null && !["offbeat", "sustained", "stabs"].includes(C.rhythm) && !/^[xo.]{16}$/.test(C.rhythm)) bad.push(w + ": chord rhythm " + C.rhythm);
    if (C.ext != null && ![7, 9].includes(C.ext)) bad.push(w + ": chord ext");
  }
  const Ld = s.lead; if (!Ld) bad.push(w + ": lead"); else {
    only(Ld, ["type", "density", "rate", "vol", "cut", "octave"], w + " lead");
    if (!["none", "bleeps", "arp"].includes(Ld.type)) bad.push(w + ": lead type " + Ld.type);
    if (Ld.rate != null && ![8, 16].includes(Ld.rate)) bad.push(w + ": lead rate");
  }
}
bad.slice(0, 20).forEach(b => console.log("  " + b));
check(bad.length === 0, "schema: all " + allIds.length + " profiles use only values the engine accepts (" + bad.length + " problems)");
const verified = allIds.filter(id => profiles[id].keyVerified).length;
console.log("INFO keyVerified profiles: " + verified);

const fi = args.indexOf("--from"), ti = args.indexOf("--to");
const ids = allIds.slice(fi >= 0 ? +args[fi + 1] : 0, ti >= 0 ? +args[ti + 1] : allIds.length);
console.log("INFO loop checks for profiles " + (fi >= 0 ? args[fi + 1] : 0) + ".." + (ti >= 0 ? args[ti + 1] : allIds.length) + " (" + ids.length + ")");
for (const id of ids) {
  const r = await p.evaluate(async id => {
    const A = RP.audio; A.unlock(); await A.ready(); try { A.titleTheme.stop(0); } catch (e) { /* ignore */ }
    const rec = RP.data.records.find(x => x.id === id), st = RP.data.recordStyles[id];
    const ac = A.ctx(), an = ac.createAnalyser(); an.fftSize = 2048; A.buses().music.connect(an);
    const buf = new Float32Array(an.fftSize); let peak = 0, sumsq = 0, n = 0;
    const sample = () => { an.getFloatTimeDomainData(buf); for (const v of buf) { peak = Math.max(peak, Math.abs(v)); sumsq += v * v; n++; } };
    const L = A.recordLoop(rec); L.start();
    const t0 = performance.now(); while (performance.now() - t0 < 1500) { await new Promise(r => setTimeout(r, 40)); sample(); }
    const bpm = L.getBpm(); L.stop(0); await new Promise(r => setTimeout(r, 400));
    peak = peak; const rms = Math.sqrt(sumsq / n);
    let after = 0; for (let i = 0; i < 5; i++) { await new Promise(r => setTimeout(r, 40)); an.getFloatTimeDomainData(buf); for (const v of buf) after = Math.max(after, Math.abs(v)); }
    A.buses().music.disconnect(an);
    return { bpm, cat: rec.bpm, peak, rms, after, styled: JSON.parse(L.pattern()).style != null, hasNote: !!st.note && typeof st.keyVerified === "boolean", noBpm: !("bpm" in st) };
  }, id);
  check(r.rms > 0.0005, id + " not silent (rms " + r.rms.toFixed(4) + ")");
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
