// The security headers from vercel.json do not break the game: a tiny static server sends them, then the pages load,
// a new game starts, the jukebox plays a (mocked) iTunes preview over fetch, and no CSP violation or console error appears.
// usage: node tests/csp.mjs [--page dist/index.html]   ("/" serves --page; the other pages come from dist/)
import { createRequire } from "module";
import http from "http";
import fs from "fs";
import path from "path";
const require = createRequire(import.meta.url);
const { chromium } = require("/opt/node-tools/node_modules/playwright");
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const args = process.argv.slice(2);
const pi = args.indexOf("--page");
const pageFile = path.resolve(pi >= 0 ? args[pi + 1] : path.join(root, "dist/index.html"));
const DIST = path.join(root, "dist");
const cfg = JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8"));
const hdrs = {};
for (const h of (cfg.headers || []).filter(x => x.source === "/(.*)").flatMap(x => x.headers)) hdrs[h.key.toLowerCase()] = h.value;
let failures = 0;
const check = (ok, name, info = "") => { console.log((ok ? "PASS " : "FAIL ") + name + (ok ? "" : "  " + info)); if (!ok) failures++; };
check(!!hdrs["content-security-policy"] && hdrs["x-content-type-options"] === "nosniff" && !!hdrs["referrer-policy"] && !!hdrs["permissions-policy"], "vercel.json carries CSP, nosniff, Referrer-Policy, Permissions-Policy");
check(!/itunes\.apple\.com[^;]*;/.test((/script-src[^;]*/.exec(hdrs["content-security-policy"]) || [""])[0]), "script-src does not allow itunes.apple.com");

const types = { ".html": "text/html; charset=utf-8", ".png": "image/png" };
const srv = http.createServer((req, res) => {
  let u = decodeURIComponent(req.url.split("?")[0]);
  if (u.startsWith("/_vercel/")) { res.writeHead(200, { ...hdrs, "content-type": "text/javascript" }); return res.end("/* vercel insights stand-in */"); }   // Vercel serves this itself
  const f = u === "/" ? pageFile : path.join(DIST, path.normalize(path.extname(u) ? u : u + ".html"));
  if (!(f === pageFile || f.startsWith(DIST)) || !fs.existsSync(f)) { res.writeHead(404, hdrs); return res.end("nf"); }
  res.writeHead(200, { ...hdrs, "content-type": types[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(res);
}).listen(0, "127.0.0.1");
await new Promise(r => srv.on("listening", r));
const base = "http://127.0.0.1:" + srv.address().port;
const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
const p = await (await browser.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
const errs = [];
await p.addInitScript(() => { window.__v = []; document.addEventListener("securitypolicyviolation", e => window.__v.push(e.violatedDirective + " " + e.blockedURI.slice(0, 80))); });
p.on("pageerror", e => errs.push(e.message));
p.on("console", m => { if (m.type() === "error" && !/favicon|Failed to load resource.*404/.test(m.text())) errs.push("console: " + m.text().slice(0, 140)); });
const wav = () => { const sr = 8000, n = sr, b = Buffer.alloc(44 + n * 2); b.write("RIFF", 0); b.writeUInt32LE(36 + n * 2, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(sr, 24); b.writeUInt32LE(sr * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(n * 2, 40); return b; };
let REC = { artist: "x", title: "y" }; const itunes = [];
const cors = { "access-control-allow-origin": "*" };
await p.route("**/itunes.apple.com/search**", route => {
  const url = route.request().url(); itunes.push(url);
  route.fulfill({ status: 200, headers: { ...cors, "content-type": "application/json" }, body: JSON.stringify({ resultCount: 1, results: [{ artistName: REC.artist, trackName: REC.title.replace(/ \(.*\)$/, ""), previewUrl: "https://audio-ssl.itunes.apple.com/qa/p.wav", trackTimeMillis: 2000 }] }) });
});
await p.route("**/audio-ssl.itunes.apple.com/**", route => route.fulfill({ status: 200, headers: { ...cors, "content-type": "audio/wav" }, body: wav() }));
for (const pg of ["/", "/level1", "/links", "/takedown"]) {
  const r = await p.goto(base + pg); await p.waitForTimeout(600);
  const ok = r.ok() && await p.evaluate(() => !!document.querySelector("#title .menu, main, h1"));
  const csp = r.headers()["content-security-policy"];
  check(ok && !!csp, "page " + pg + " loads with the CSP header");
  const v = await p.evaluate(() => window.__v.splice(0)); check(!v.length, "no violations on " + pg, JSON.stringify(v));
}
await p.goto(base + "/"); await p.waitForSelector("#title .menu button");
await p.locator("#title .menu button", { hasText: "NEW GAME" }).click();
await p.locator("#title .namebox input").fill("CSP"); await p.locator("#title .namebox .btn").click();
await p.waitForSelector(".overlay.card .btn"); await p.waitForTimeout(500); await p.locator(".overlay.card .btn").click();
for (let i = 0; i < 40; i++) { if (!(await p.evaluate(() => RP.test.isBusy())) && i > 3) break; await p.keyboard.press("Space"); await p.waitForTimeout(120); }
const room = await p.evaluate(() => RP.state.room); check(!!room, "new game starts under the CSP", String(room));
await p.evaluate(() => { RP.onQuit(); RP.stream.unlock(); }); await p.waitForTimeout(400);
await p.locator("#title .menu button", { hasText: "EXTRAS" }).click();
await p.locator("#title .menu button", { hasText: "JUKEBOX" }).click(); await p.waitForTimeout(300);
REC = await p.evaluate(() => { const r = (RP.data.records || []).slice().sort((a, b) => a.artist.localeCompare(b.artist) || a.year - b.year)[0]; return { artist: RP.stream.simp.artist(r.artist), title: RP.stream.simp.title(r.title) }; });
await p.locator(".rb-row").first().click(); await p.waitForTimeout(2500);
const st = await p.evaluate(() => ({ log: RP.stream.log.slice(-3).join(" ; "), toast: (document.querySelector("#toast") || {}).textContent || "" }));
check(itunes.length > 0 && /playing https:\/\/audio-ssl\.itunes\.apple\.com/.test(st.log), "jukebox streams through fetch (no script tag) under the CSP", JSON.stringify(st));
check(!(await p.evaluate(() => [...document.scripts].some(s => /itunes/.test(s.src)))), "no iTunes script tag was added");
const v = await p.evaluate(() => window.__v); check(!v.length, "zero securitypolicyviolation events", JSON.stringify(v));
check(!errs.length, "no console or page errors", errs.slice(0, 4).join(" | "));
await browser.close(); srv.close();
console.log(failures ? failures + " FAILURE(S)" : "ALL PASS");
process.exitCode = failures ? 1 : 0;
