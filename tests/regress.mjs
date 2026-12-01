// Regression checks for the review fixes (F1 F4 F5 F6 F7 F8), headless.
// usage: node tests/regress.mjs [--page dist/index.html]
import { createRequire } from "module";
import path from "path";
const require = createRequire(import.meta.url);
const { chromium } = require("/opt/node-tools/node_modules/playwright");
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const args = process.argv.slice(2);
const i = args.indexOf("--page");
const page = path.resolve(i >= 0 ? args[i + 1] : path.join(root, "dist/index.html"));
let failures = 0;
const check = (ok, name, info = "") => { console.log((ok ? "PASS " : "FAIL ") + name + (ok ? "" : "  " + info)); if (!ok) failures++; };
const browser = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
async function open(init) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const p = await ctx.newPage(); const errs = [];
  p.on("pageerror", e => errs.push(e.message));
  if (init) await p.addInitScript(init);
  await p.goto("file://" + page); await p.waitForSelector("#title .menu button"); await p.waitForTimeout(300);
  return { p, errs, ctx };
}
const enter = (p, act) => p.evaluate(async act => {
  RP.test.setFast(true);
  document.querySelectorAll("#title").forEach(e => e.remove()); RP.hideGame(false); RP.layout();
  RP.reset(); RP.state.name = "DJ TEST"; await RP.startAct(act, { noCard: true });
}, act);

// F1: loading a save does not run the previous room's leave hook
{
  const { p, errs, ctx } = await open();
  await enter(p, 1);
  const r = await p.evaluate(async () => {
    RP.test.noSave = true;
    await RP.goto("a1_synergex", 300, 230, "front", { instant: true });
    RP.state.f.a1_alarm = true;
    const snap = JSON.parse(JSON.stringify(RP.state));
    await RP.restore(snap);
    const viaRestore = RP.state.f.a1_alarm;
    localStorage.setItem("reparte.save.v2", JSON.stringify(snap));
    RP.state.f.a1_alarm = false;
    const ok = await RP.loadSave();
    return { viaRestore, ok, viaLoadSave: RP.state.f.a1_alarm, room: RP.state.room };
  });
  check(r.viaRestore === true && r.viaLoadSave === true && r.ok, "F1 fire alarm survives restore and loadSave", JSON.stringify(r));
  check(!errs.length, "F1 no page errors", errs.join("|"));
  await ctx.close();
}

// F5: malformed saves are refused in one place, with no half-loaded game
{
  const bad = {
    fNull: { room: "bedroom", act: 1, f: null, inv: null, records: "x" },
    invStr: { room: "bedroom", act: 1, f: {}, inv: "x" },
    actNaN: { room: "bedroom", act: "q", f: {} },
    noRoom: { room: "nowhere", act: 1, f: {} },
    arr: [1, 2],
  };
  const { p, errs, ctx } = await open();
  const r = await p.evaluate(async bad => {
    const out = {};
    for (const [k, d] of Object.entries(bad)) {
      localStorage.setItem("reparte.save.v2", JSON.stringify(d));
      localStorage.setItem("reparte.save.v2.slot1", JSON.stringify({ S: d, when: 1, label: "x" }));
      out[k] = { has: RP.hasSave(), load: await RP.loadSave(), slot: RP.slots()[0].empty, restore: await RP.restore(d) };
    }
    localStorage.setItem("reparte.save.v2", "{not json");
    out.garbage = { has: RP.hasSave(), load: await RP.loadSave() };
    return out;
  }, bad);
  for (const [k, v] of Object.entries(r)) check(!v.has && !v.load && v.slot !== false && !v.restore, "F5 refused: " + k, JSON.stringify(v));
  check(!errs.length, "F5 no page errors", errs.join("|"));
  await ctx.close();
  // CONTINUE with a bad save: button disabled; bad progress value: Chapter Select still opens
  for (const [k, init] of [["bad save", () => localStorage.setItem("reparte.save.v2", JSON.stringify({ room: "bedroom", act: 1, f: null }))],
    ["unlocked {}", () => localStorage.setItem("reparte.unlocked", "{}")], ["unlocked string", () => localStorage.setItem("reparte.unlocked", '"zzz"')]]) {
    const o = await open(`(${init.toString()})()`);
    const cont = await o.p.locator("#title .menu button", { hasText: "CONTINUE" }).count() ? await o.p.locator("#title .menu button", { hasText: "CONTINUE" }).isEnabled() : false;
    const ch = o.p.locator("#title .menu button", { hasText: "CHAPTER SELECT" });
    if (await ch.count()) { await ch.click(); await o.p.waitForTimeout(300); }
    await o.p.evaluate(async () => { RP.test.setFast(true); localStorage.setItem("reparte.unlocked", '{}'); RP.test.noSave = true; });
    check(!cont && !o.errs.length && await o.p.evaluate(() => !!document.getElementById("title")), "F5 " + k + ": title intact, CONTINUE off, no errors", JSON.stringify({ cont, errs: o.errs }));
    await o.ctx.close();
  }
}

// F6: the Level 5 outfit comes back on load
{
  const { p, errs, ctx } = await open();
  await enter(p, 5);
  const r = await p.evaluate(async () => {
    RP.test.noSave = true;
    const sig = () => { const k = RP.chars.get("kid"); return JSON.stringify({ top: k.top, acc: k.acc }); };
    const coat = sig();
    await RP.test.run([["goto", "a5_studio", 40, 224], ["answers", [1]], ["use", "hot:a5_rail"]]);
    const shirt = sig(), flag = RP.state.f.a5_outfit;
    await RP.restore(JSON.parse(JSON.stringify(RP.state)));
    return { coat, shirt, flag, after: sig() };
  });
  check(r.flag === "shirt" && r.shirt !== r.coat && r.after === r.shirt, "F6 outfit re-applied after restore", JSON.stringify(r));
  check(!errs.length, "F6 no page errors", errs.join("|"));
  await ctx.close();
}

// F7: the hidden game does not draw while the title shows, and comes back after CONTINUE
{
  const { p, errs, ctx } = await open();
  await enter(p, 1);
  await p.evaluate(() => { RP.test.setFast(false); RP.test.noSave = false; window.__d = 0; const c = document.getElementById("cv").getContext("2d"); const o = c.drawImage.bind(c); c.drawImage = function () { window.__d++; return o.apply(c, arguments); }; });
  const rate = async () => { await p.evaluate(() => { window.__d = 0; }); await p.waitForTimeout(1000); return p.evaluate(() => window.__d); };
  const live = await rate();
  await p.evaluate(() => { RP.save(); RP.onQuit(); }); await p.waitForTimeout(400);
  const onTitle = await rate();
  await p.locator("#title .menu button", { hasText: "CONTINUE" }).click(); await p.waitForTimeout(600);
  const back = await rate();
  check(live > 30 && onTitle < 5 && back > 30, "F7 draws/s: game " + live + ", title " + onTitle + ", after CONTINUE " + back, "");
  check(!errs.length, "F7 no page errors", errs.join("|"));
  await ctx.close();
}

// F4: only Apple hosts are accepted as preview sources
{
  const { p, ctx } = await open();
  const r = await p.evaluate(() => ["https://audio-ssl.itunes.apple.com/a.m4a", "https://is1-ssl.mzstatic.com/x.m4a", "http://audio-ssl.itunes.apple.com/a", "https://evil.example/itunes.apple.com/a", "https://itunes.apple.com.evil.example/a", "javascript:alert(1)", ""].map(RP.stream.previewOk));
  check(JSON.stringify(r) === JSON.stringify([true, true, false, false, false, false, false]), "F4 preview URL allow-list", JSON.stringify(r));
  await ctx.close();
}

// F8: CREDITS text
{
  const { p, errs, ctx } = await open();
  await p.locator("#title .menu button", { hasText: "EXTRAS" }).click(); await p.waitForTimeout(200);
  await p.locator("#title .menu button", { hasText: "CREDITS" }).click(); await p.waitForTimeout(300);
  const r = await p.evaluate(() => {
    return { text: document.querySelector("#title .panelbox").textContent };
  });
  check(/Apple's official 30-second previews/.test(r.text), "F8 credits mention the Apple previews", r.text.slice(0, 80));
  check(!errs.length, "credits no page errors", errs.join("|"));
  await ctx.close();
}
await browser.close();
console.log(failures ? failures + " FAILURE(S)" : "ALL PASS");
process.exitCode = failures ? 1 : 0;
