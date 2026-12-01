// Measures tempo, key/mode and a few coarse descriptors of every catalog record from Apple's public 30-second previews.
// Resolves each record with the game's own resolver (src/core/stream.js + data/stream_alias.js, via curl as in stream-check.mjs),
// downloads the preview to a scratch dir, decodes it with ffmpeg and runs tools/measure_audio.py (python3 + numpy).
// Only scalars are kept (tempo, key, mode, confidences, brightness, swing, loudness); audio never enters the repo.
//   node tools/measure-records.mjs [--limit N] [--only id1,id2] [--delay 8000] [--retry-null] [--scratch DIR] [--out FILE]
// Resumable: records already in the output are skipped (records that failed for a network reason are retried with --retry-null).
// A run handles at most N unmeasured records (default all); run it again and again in chunks until it reports 0 left.
import fs from "fs"; import path from "path"; import vm from "vm"; import { execFileSync } from "child_process";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf("--" + k); return i >= 0 ? args[i + 1] : d; };
const delay = +opt("delay", 8000), limit = +opt("limit", 1e9);
const only = opt("only", "") ? opt("only").split(",") : null;
const scratch = opt("scratch", "/tmp/claude-0/-home-user-Repartee-/faa64962-633d-555a-9a4c-3c3697c5e5f2/scratchpad/measure");
const outFile = path.resolve(opt("out", path.join(root, "docs/research/record_measurements.json")));
const sleep = ms => new Promise(r => setTimeout(r, ms));
fs.mkdirSync(scratch, { recursive: true });

const win = { RP: { u: { mulberry: () => () => 0, hashStr: () => 0, clamp: a => a, store: { get: () => null, set() {} } }, data: {}, audio: { recordLoop() {}, onPauseChange() {}, onMuteChange() {} } } };
let last = 0;
const throttle = async () => { const w = last + delay - Date.now(); if (w > 0) await sleep(w); last = Date.now(); };
const fetchText = async url => { // one retry after 15 s on an empty reply, 403 or error
  for (let a = 0; a < 2; a++) {
    await throttle();
    try { const t = execFileSync("curl", ["-sS", "-m", "25", url], { encoding: "utf8" }); if (t.trim() && !/^\s*<(!doctype|html)/i.test(t)) return t; } catch (e) { /* retry */ }
    if (a === 0) { await sleep(15000); last = Date.now(); }
  }
  throw new Error("api failed after retry");
};
const document = { hidden: false, addEventListener() {}, createElement: () => ({ remove() {} }),
  head: { appendChild(sc) { (async () => {
    const cb = /[?&]callback=([\w$]+)/.exec(sc.src)[1];
    try { win[cb](JSON.parse(await fetchText(sc.src.replace(/&callback=[\w$]+/, "")))); } catch (e) { if (sc.onerror) sc.onerror(); }
  })(); } } };
const ctx = vm.createContext({ window: win, document, setTimeout, clearTimeout, setInterval, clearInterval, performance, btoa, AbortController, console, Audio: function () {}, fetch: () => Promise.reject(new Error("no fetch")) });
for (const f of fs.readdirSync(path.join(root, "src/data")).filter(f => f.endsWith(".js")).sort()) { try { vm.runInContext(fs.readFileSync(path.join(root, "src/data", f), "utf8"), ctx); } catch (e) { /* needs the full game */ } }
vm.runInContext(fs.readFileSync(path.join(root, "src/core/stream.js"), "utf8"), ctx);
const ST = win.RP.stream; let records = win.RP.data.records || [];

const out = fs.existsSync(outFile) ? JSON.parse(fs.readFileSync(outFile, "utf8")) : {};
const save = () => fs.writeFileSync(outFile, JSON.stringify(out, null, 1) + "\n");
const retry = args.includes("--retry-null"); // re-run entries that failed for a network/tool reason
let todo = records.filter(r => (!only || only.includes(r.id)) && (!(r.id in out) || (retry && out[r.id] && out[r.id].transient)));
console.log(`${records.length} records, ${Object.keys(out).length} already done, ${todo.length} to do${todo.length > limit ? `, doing ${limit}` : ""}`);
todo = todo.slice(0, limit);
const today = new Date().toISOString().slice(0, 10);

for (const rec of todo) {
  const base = { artist: rec.artist, title: rec.title, catalogBpm: rec.bpm, bpmEst: !!rec.bpmEst };
  let entry;
  try {
    const n0 = ST.log.length; const r = await ST.resolve(rec);
    if (!r) { const why = ST.lastWhy || ST.log.slice(n0).join("; "); entry = { ...base, matched: null, tempo: null, key: null, reason: "no preview: " + why }; }
    else {
      const m4a = path.join(scratch, rec.id + ".m4a"), wav = path.join(scratch, rec.id + ".wav");
      await sleep(1500);
      execFileSync("curl", ["-sS", "-m", "60", "-o", m4a, r.url]);
      execFileSync("ffmpeg", ["-v", "error", "-y", "-i", m4a, "-ac", "1", "-ar", "22050", "-sample_fmt", "s16", wav]);
      const res = JSON.parse(execFileSync("python3", ["-I", path.join(root, "tools/measure_audio.py"), wav, String(rec.bpm)], { encoding: "utf8" }));
      entry = { ...base, matched: r.artist + " - " + r.title, durationSec: r.duration,
        tempo: res.tempo, tempoRaw: res.tempoRaw, tempoConfidence: res.tempoConfidence,
        key: res.key, mode: res.mode, keyRunnerUp: res.keyRunnerUp, keyConfidence: res.keyConfidence, keyCorrelation: res.keyR, keyConfident: res.keyConfident,
        brightnessHz: res.brightnessHz, swing: res.swing, loudnessDb: res.loudnessDb, measuredOn: today };
      fs.rmSync(m4a, { force: true }); fs.rmSync(wav, { force: true });
    }
  } catch (e) { entry = { ...base, matched: null, tempo: null, key: null, reason: "error: " + String(e.message).split("\n")[0], transient: true }; }
  out[rec.id] = entry; save();
  console.log(rec.id.padEnd(22) + (entry.tempo ? `${entry.tempo} bpm (cat ${rec.bpm}, raw ${entry.tempoRaw}, c${entry.tempoConfidence})  ${entry.key} ${entry.mode} (m${entry.keyConfidence})  ${entry.matched}` : "UNMEASURED " + entry.reason));
}
const left = records.filter(r => !(r.id in out)).length;
console.log(`done this run: ${todo.length}; records without an entry: ${left}`);
