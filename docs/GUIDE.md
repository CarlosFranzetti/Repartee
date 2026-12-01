# re:parteé guide

How the game is built and designed. Current status, open work and history are in [`LATEST.md`](LATEST.md); the walkthrough is in [`WALKTHROUGH.md`](WALKTHROUGH.md).

## Contents

1. [Engine API](#engine-api)
2. [Paint kit](#paint-kit)
3. [Art and writing style](#art-and-writing-style)
4. [Mini-games](#mini-games)
5. [Story bible](#story-bible)
6. [Game analysis](#game-analysis)

## Engine API

Everything is plain browser JavaScript on one global, `window.RP`. Each source file is a classic
script wrapped in an IIFE:

```js
(function () {
"use strict";
const RP = window.RP;
const { R, P, ell, txt, bayer, mulberry } = RP.u;   // pixel helpers (src/core/util.js)
const PK = RP.PK;                                   // paint kit (src/core/paint.js, docs/GUIDE.md#paint-kit)
...
})();
```

The **reference implementation** of everything below is `src/acts/act1/10_bedroom.js` (a full
room with lighting, items, combos, off-screen voices, phone, a mini-game and a walkthrough) and
`src/minigames/beatmatch.js` (a full mini-game). Read them before writing content.

### Build & test

```
node tools/build.mjs --out /path/in/your/scratchpad/game.html   # build your own copy (safe in parallel)
node tests/run.mjs walk <key> --act N --page /path/game.html     # run RP.walkthroughs[key] headless, fast mode
node tests/run.mjs shot <roomId> out.png --act N --page /path/game.html [--state '{"f":{"a2_x":true}}'] [--x 300 --y 230 --face left]
node tests/run.mjs mg <miniGameId> out.png --page /path/game.html [--params '{"difficulty":2}'] [--wait 1500] [--eval "js"]
node tests/run.mjs smoke --page /path/game.html                    # start every act, list mini-games
```
Then **Read the PNG** to look at your work. A file with a syntax error is skipped by the build
(it prints `SYNTAX ERROR (file skipped)`), so always check the build output. Page errors are
printed by the test runner and make it exit non-zero.

Coordinates: the scene is **640×256 logical pixels**. The floor usually spans y≈205–252.
Characters are ~96 px tall, feet at their (x, y).

### State

`RP.state` (also passed as `S` to every handler):

| field | meaning |
|---|---|
| `S.f` | flags object. **Prefix every flag with your act**: `a2_metVic`, `a3_hunt` ... |
| `S.money` | dollars (float). Change with `RP.money(delta)` (shows a toast) |
| `S.followers` | fans. Change with `RP.followers(delta)` |
| `S.inv` | inventory item ids (order = display order) |
| `S.records` | ids of records in the player's crate (see catalog below) |
| `S.gear` | `{ decks, turntables, mixer, monitors, headphones, cartridge }` → gear ids from `RP.data.gear` |
| `S.clock` | HUD time label, e.g. `"WED 9:02 AM"`; set with `RP.setClock(s)` |
| `S.unlocked` | location ids visible on the subway map; add with `RP.unlock(id, ...)` |
| `S.msgs` | phone messages; add with `RP.text(from, text)` |
| `S.name` | the player's DJ name (uppercase string). Use it! Promoters misspell it. |
| `S.act`, `S.room` | current act number / room id |

### Acts

```js
RP.defineAct({
  n: 2, id: "act2", title: "UNDERGROUND HUSTLER", sub: "Bushwick, two weeks later",
  blurb: "One line for the chapter-select menu.",
  start: { room: "a2_couch", x: 300, y: 230, face: "front" },
  setup(S, carry) {           // carry=false: chapter select / fresh start. carry=true: continuing from act 1
    if (!carry) { S.money = 40; S.records = [...]; }       // sensible baseline for chapter select
    S.inv = ["phone", ...];   // usually reset inventory to what this act needs
    S.gear = Object.assign({ decks: "pioneer_cdj_350", mixer: "numark_m101usb", monitors: "krk_rokit_5_g4" }, S.gear);
    S.clock = "MON 2:10 PM";
    S.unlocked = ["a2_loc_couch", ...];
  },
  wardrobe: { top: {...}, acc: ["headphones"] },   // optional: restyle the kid for this act
  async intro(S) { await RP.lines([...]); },        // runs after the title card
  doneTitle: "...", doneText: S => "...",           // shown by RP.completeAct
  combos: [ ["itemA", "itemB", handler], ... ]      // optional act-wide item+item combos
});
```
End an act with `await RP.completeAct([[bool, "checklist line"], ...])`. It shows the summary card
and starts the next act with `carry: true`.

### Rooms

```js
RP.room({
  id: "a2_couch", act: 2, name: "Marcus's couch",
  width: 640,                       // >640 makes a scrolling room; camera follows the kid
  paint(c, S, inst) { ...; return emissiveRects; },  // static background, cached
  cacheKey: S => S.f.a2_tvOn ? "tv" : "",           // repaint when this string changes
  draw(c, S, t, inst) {},           // per-frame, under actors (blinking lights, TV static)
  drawFront(c, S, t, inst) {},      // per-frame, over actors (foreground pillar, booth front)
  drawTop(c, S, t, inst) {},        // per-frame, after lighting (UI-ish overlays)
  light: S => ({ ... }),            // see Lighting; omit for full-bright
  lightKey: S => "...",             // recompute light map when this changes
  fx: [ { type: "dust", rect: [x,y,w,h] }, ... ],   // see Effects
  ambience: "street",               // "street"|"rain"|"crowd"|"club_through_wall"|"subway"|"office"|"festival"|"airport"|"room"|null
  music: { genre: "house", bpm: 124, volume: 0.45, filter: ["lowpass", 900] },  // background loop, null to stop
  walk: [[x,y], ...],               // CONVEX polygon the kid can walk in
  scale: [yFar, sFar, yNear, sNear],// optional perspective scaling of characters by y
  start: { x, y, face },            // default arrival point
  actors: [ ... ] | S => [ ... ],   // NPCs (see Actors)
  sprites: [ { y: 222, vis: S => !S.f.x, draw: (c, S, t) => {...} }, ... ],  // depth-sorted props
  hotspots: [ ... ],
  combos: [ ["itemId", "hotspotOrItemId", handler], ... ],
  enter: async (S, fromRoomId) => {},   // after fade-in (panel locked while it runs)
  leave: async (S, toRoomId) => {},
  update(dt, S, t, inst) {},        // per-frame logic
  self: { look: "...", talk: "..." } // override "yourself" responses in this room
});
```

#### Hotspots

```js
{ id: "jukebox", name: "jukebox",          // name may be a function S => string
  r: [x, y, w, h] | rects: [[...],[...]] | poly: [[x,y],...],   // geometry (or functions of S)
  z: 30,                                    // higher wins when overlapping (default 10)
  vis: S => !S.f.a2_jukeboxGone,            // hide when false
  walk: [x, y, "back"],                     // where the kid stands to use it (or S => [...])
  floor: true,                              // floor decals: a plain click walks instead of acting
  noWalk: true,                             // act from where you stand
  exit: { room: "a2_street", x: 40, y: 232, face: "right" }   // doorway: plain click walks there and leaves
        | S => (S.f.a2_unlocked ? { room: ... } : "It's locked.")   // a string blocks with that line
        | "travel",                         // opens the subway map
  look, pickup, use, open, close, push, pull, talk,   // handlers
  give: (S, itemId) => ...,                 // fallback when an item is given and no combo matches
  walkTo: (S) => ...                        // runs after a plain click walks here
}
```

**Handlers** may be a string (the kid says it), an array of lines (see `RP.lines`), or a
function `(S, target) => ...` (may be async). A function may return a string/array to be said.

**Combos** `[a, b, handler]` match in either order, where `a`/`b` are item ids or hotspot/actor
ids. "Use X with Y" and "Give X to Y" both look up combos first.

Default responses exist for every verb, but **every hotspot should answer `look`** and the
important ones should have custom lines for the other plausible verbs. Funny wrong-verb lines
are a big part of the genre.

#### Actors (NPCs)

```js
actors: [
  { id: "a2_vic", char: "a2_vic", x: 420, y: 228, face: "left", act: "stand",   // act: stand|dance|dj|sit|phone|point|crouch
    name: "Vic", vis: S => !S.f.a2_vicLeft, expr: "angry", scale: 1, z: 0, hotZ: 80, noTurn: false },
  { crowd: { n: 18, rect: [100, 200, 400, 40], seed: 4, face: "back", act: "dance", scale: 0.85, opts: {} } }
]
```
- `char` is a character id from `RP.chars.define` (defaults to `id`).
- Talking/looking uses the room hotspot with the same `id` (no geometry needed):
  `hotspots: [{ id: "a2_vic", look: "...", talk: async S => {...}, give: (S, item) => ... }]`.
- The kid walks next to an actor before talking; actors turn to face the kid.
- Script helpers: `RP.actor(id)` → instance (`.x .y .face .act .expr .vis .name`),
  `RP.npcWalk(id, x, y, face)` (await it), `RP.place(id, x, y, face)`.
  The kid is `RP.actor("kid")`.

#### Characters

```js
RP.chars.define("a2_vic", {
  name: "Vic", height: 96, build: "thin"|"average"|"stocky"|"big", figure: "curvy"|null,
  skin: "#c98a62",
  hair: { style: "messy|short|slick|buzz|bald|curly|afro|long|bob|bun|ponytail|mohawk|locs", color },
  facial: null|"mustache"|"beard"|"goatee"|"stubble", facialColor,
  top: { style: "tee|tank|hoodie|jacket|bomber|suit|cardigan|shirt|polo|coat|dress|vest|mesh|apron",
         color, color2 /*inner/lining*/, print: null|"circle"|"stripe"|"logo"|"text", text: "STAFF", printColor, tie: false, tieColor, backText },
  bottom: { style: "jeans|pants|cargo|track|shorts|skirt|none", color, tights },
  shoes: { style: "sneakers|boots|shoes", color },
  acc: ["glasses","shades","cap","beanie","bucket","hood","headphones","chain","earring","lanyard","bag","clipboard","watch","tattoo","apron"],
  hatColor, headphonesOn: true, bagColor, glassesColor, blush: true,
  voice: "#ffd27a"   // speech text color
});
RP.chars.random(seed, { top, name, override: {...} })   // random NYC partygoer definition
```
Recurring characters are in `src/data/cast.js`: `lou, dante, ray, marcus, kosmo, eddie, twinkie, axl, jess`.
Restyle per act with `RP.chars.update("dante", { top: {...} })`. Characters are shaded
automatically from the room light (key light direction, rim light, cast shadow). You never
draw them by hand.

### Lighting

```js
light: S => ({
  ambient: "#463f80",                         // multiply color where no light reaches (dark rooms: deep violet/blue)
  lights: [
    { x: 470, y: 32, r: 250, color: "#ffe2c0", steps: 5, sy: 1.25, power: 1 },   // point light, banded + dithered
    { box: [216, 30, 120, 94], r: 40, color: "#6f66b8", steps: 2 },             // rectangular light (window, doorway)
    { x: 300, y: 60, r: 180, color: "#ff3fa4", rim: true }                      // colored light that also rim-lights characters
  ],
  emissive: [[x,y,w,h], ...],   // stays full-bright (screens, neon). paint() return value is added automatically
  halos: [{ x, y, r: 20, color: "#ffb060", strength: 1 }],  // additive dithered glow
  rims: [{ x, y, r, color }],    // extra rim-light sources for characters
  key: { x, y },                 // force the key-light direction for characters
  shadow: 0.6,                   // contact/cast shadow strength (0..1)
  cast: true                     // projected cast shadows on (default)
})
```
`RP.relight()` forces both background and light map to rebuild (after flags change what they depend on).

### Effects (`fx`)

`{type:"dust", rect, count, color, on: () => bool}` · `{type:"rain", width, floor, count}` ·
`{type:"steam"|"smoke", x, y, rise, size, drift, color}` · `{type:"haze", rect, color, density}` ·
`{type:"beams", origins:[[x,y],...], colors, base: angleRad, swing, len, width, alpha, period}` ·
`{type:"strobe", period, flash, alpha}` · `{type:"blink", items:[{r:[x,y,w,h], color, off, rate, phase, flicker}]}` ·
`{type:"confetti", count, colors, floor}` · `{type:"cars", y, dir, period}` · `{type:"custom", draw(c, dt, t, fx)}`.
Every fx accepts `on: () => bool`.

### Items

```js
RP.item("a2_towel", {
  name: "borrowed towel",   // or S => string
  short: "Towel",           // inventory label (≤ 9 chars)
  icon: (c, S) => RP.icons.towel(c, "#5a8ad8"),   // 32×24 canvas; see src/core/icons.js
  iconKey: S => "...",      // re-render icon when this changes
  look: "...", use: ..., open: ..., useAlone: true /* "Use" acts immediately instead of asking "with what?" */
});
RP.give(id) · RP.take(id) · RP.has(id) · RP.refreshInv()
```
Icon helpers (`RP.icons`): `record(c,labelColor,warped)`, `fromRecord(c, recId)`, `cd`, `usb`, `cash(c,"20")`, `coins`, `card`,
`key`, `paper`, `flyer`, `ticket`, `bag`, `bottle`, `can`, `slice`, `phone`, `headphones`, `cable`, `box`, `clothes`, `towel`, `letter(c,"A")`.

### Dialog & scripting (all async — always `await`)

```js
await RP.say("text")                 // the kid speaks
await RP.say("text", "a2_vic")       // an actor in the room speaks (color = character voice)
await RP.say("text", "nar")          // narrator caption
await RP.lines(["kid line", "@a2_vic Vic's line", "@nar Later that night...", async () => {...}])
const i = await RP.choose(["Option A", "Option B", "Leave"])   // dialog choice → index
await RP.convo([                      // looping conversation menu; the kid says the chosen line
  { text: "Who's playing tonight?", run: async () => { await RP.say("...", "a2_vic"); } },
  { text: "Can I get on the list?", when: S => !S.f.a2_listed, once: true, run: async () => {...} },
  { text: "Later.", end: true }
]);
RP.voice("a2_radio", { color: "#ffd27a", anchor: [120, 80], prefix: "RADIO: " })   // off-screen speaker for "@a2_radio ..."
await RP.walkTo(x, y, face) · await RP.wait(ms) · await RP.fadeTo(1, ms) / RP.fadeTo(0)
RP.shake(ms) · RP.flash("#fff", ms) · RP.toast("text") · RP.sfx("cash")
await RP.goto(roomId, x, y, face)    // change room (fades)
await RP.travel()                    // subway map
await RP.phone([{ from: "VIC", text: "...", hot: true }, ...])   // show texts (and store them)
RP.text("VIC", "text")               // quietly add a message (toast "New message")
await RP.card({ kicker, title, sub, body: ["p1", "p2"], checks: [[true, "did x"]], button })
await RP.mg.play("crowdRead", { ... })   // mini-game → result object (see docs/GUIDE.md#mini-games)
await RP.run(async () => {...})      // run a cutscene from a non-handler context with the panel locked
```
Timers in content: prefer `RP.wait(ms)` over raw `setTimeout` in scripts, so a cutscene stands still while the game
is paused (see "Pause, sound switch, save slots" below).

Sound: `RP.sfx(name)` — click, thump, crackle, ring, buzz, ping, door, doorBuzz, footstep, coin, cash,
pickup, drop, error, success, unlock, camera, typing, microwave, alarm, spray, scratch, needle, rewind,
cheer, boo, whoosh, train, siren, splash, zip, shower, knock, glass, horn, blip, select, fail.
Music loops: `RP.audio.loop({genre, bpm, seed, energy, volume})` → `{start, stop(fade), setBpm, setFilter, setEnergy, nudge, phase, onBeat}`;
`RP.audio.recordLoop(RP.rec(id))`; `RP.setMusic({...}|null)`; `RP.audio.setAmbience(kind|null)`; `RP.audio.mixer()`.

### Records, gear, lore (REAL data — use it)

- `RP.data.records` — verified real releases: `{ id, artist, title, label, year, format, genre, city, bpm, bpmEst, energy (1–5), rarity, price, vibe[], fact, src, pick? }`.
  Get one with `RP.rec(id)`. Add to the crate with `RP.addRecord(id)`, check `RP.hasRecord(id)`, remove `RP.removeRecord(id)`.
  **Only use ids that exist in the catalog** (`src/data/records_house.js`, `src/data/records_more.js`).
  Lou's white label is `white_nyc93` (fictional, in `RP.data.extraRecords`).
- `RP.data.gear` — real gear with ids like `pioneer_cdj_900`, `pioneer_cdj_3000`, `technics_sl_1210mk2`, `technics_sl_1210mk7`,
  `can_electric_taula_4_mr`, `dynaudio_bm5_mkiii`, `dynaudio_core_47`, `krk_rokit_5_g4`, `sennheiser_hd25`, `ortofon_concorde_club` ...
  `RP.setGear(slot, id)`, `RP.gearInfo(id)`.
- `RP.data.lore` — `{ djs, labels, venues, stores, events }` with verified one-liners. Only state facts that appear there
  (or in a record's `fact`). Entries marked `verified: false` are names only — don't state their details.

### Locations (subway map)

```js
RP.location({ id: "a2_loc_loft", act: 2, label: "The Loft on Meserole", area: "Bushwick", room: "a2_loft", x: 60, y: 232, face: "right",
  fare: 3, mx: 230, my: 150 /* pin on the 320×200 map */, open: S => S.f.a2_gotAddress });
RP.unlock("a2_loc_loft")
```
The map shows locations of the current act that are unlocked (or whose `open(S)` is true). A hotspot
with `exit: "travel"` (subway stairs, a street corner) opens it; so does MENU → Subway map.
Set `S.f.noTravel = true` while travel must be blocked (e.g., mid-shift).

### Walkthrough tests (required for every act)

Register the full solution so it can be verified headlessly:
```js
RP.walkthroughs.act2 = [
  ["look", "hot:a2_tv"],                       // [verb, "hot:<hotspot|actor id>" | "inv:<item id>", withItem?]
  ["use", "hot:a2_door", "a2_key"],            // use a2_key with door
  ["give", "hot:a2_vic", "a2_flyer"],
  ["answers", [1, "guest list"]],              // queue dialog answers for the next RP.choose calls (index or text fragment)
  ["mg", { ok: true, score: 80 }],             // queue a mini-game result for the next RP.mg.play
  ["travel", "a2_loc_loft"],                   // travel via the subway map
  ["goto", "a2_loft", 300, 230],               // teleport (only if the story would)
  ["expect", "S.f.a2_gotSlot", "got the slot"],// JS expression with S and RP in scope
  ["run", async (S, RP) => { ... }]            // arbitrary async step
];
```
In fast mode every wait, walk, line and fade is instant, `RP.choose` takes queued answers (or the
last option when the queue is empty), `RP.travel` takes queued travel, and mini-games return the
queued result (or their `auto()` result). The walkthrough must reach `RP.completeAct` — end it with
`["expect", "S.done.includes(2)", "act 2 complete"]` (completing an act also starts the next one if it exists).

Run: `node tests/run.mjs walk act2 --act 2 --page <your build>` → must print `"ok": true` with no PAGE ERRORS.

### Pause, sound switch, save slots

**Pause** (`src/core/engine.js`): `RP.pause(true|false)`, `RP.togglePause()`, `RP.paused`. The player pauses with the
PAUSE button in the sentence bar, the `Pause` key or `Shift+P` (`P` alone is "pick up"), and automatically when the tab
is hidden (it then stays paused until RESUME). The overlay offers RESUME, SAVE GAME, LOAD GAME, SOUND ON/OFF and QUIT TO
TITLE; SAVE and QUIT are disabled while a cutscene or mini-game runs, LOAD answers "Finish this first". Pausing:
- stops the frame loop (actors, room `update`, drawing); the dt clock is reset on resume, so nothing jumps;
- freezes the game clock `RP.gnow()` (performance.now() minus paused time). Room `t`, `RP.fadeTo`, `RP.shake`, `RP.flash`
  run on it; `RP.say` lines, `RP.wait`, toasts and `RP.ptimeout(fn, ms)` / `RP.pclear(t)` are pausable timers;
- in mini-games: `host.raf` skips frames and passes a timestamp with the paused time removed, `host.timeout` /
  `host.interval` stand still, key presses are swallowed (key-ups pass). **Not covered:** raw `setTimeout` /
  `setInterval` / `performance.now()` inside a mini-game or a room script (they keep running in real time) — use the
  host helpers / `RP.wait` / the `t` argument instead. Mini-game host extras: `host.now()` (ms, the same pause-aware
  clock as the `host.raf` timestamp; use it for elapsed time) and `host.clear(h)` (cancels a `host.timeout` /
  `host.interval` handle). Room scripts: `RP.gnow()` instead of `performance.now()`, `RP.ptimeout` / `RP.pclear`
  instead of `setTimeout`. Raw timers are fine only for cosmetic one-shots (class removal, `focus()` deferral,
  resize debounce) and for audio schedulers keyed to `AudioContext.currentTime` (frozen while paused);
- suspends the AudioContext (`RP.audio.pause(on)`; every loop and scheduled note freezes in place, nothing is torn
  down) and pauses the streaming-patch `<audio>` elements.

**Sound switch**: one state, `RP.setMute(bool)` / `RP.toggleMute()` / `RP.isMuted()`, stored in `reparte.muted`. The SND
button, the pause overlay, the title's OPTIONS, SOUND button and the `M` key (not inside mini-games or text boxes) all use it.
Any button with `data-mute-label="SOUND"` gets its label kept in step. Note: mini-games that wire their own nodes
straight to `AC.destination` (beat.Match does) bypass the master mute; they only check `RP.audio.muted` when they start.

**Save slots**: the autosave (`RP.save`, CONTINUE) is unchanged. Three manual slots live at `<save key>.slot1..3` as
`{ S, when, label }` (label "Level N · room name · clock"). `RP.slots()` → `[{ n, empty, label, when }]`,
`RP.hasSlots()`, `RP.saveSlot(n)` (refused while busy or in a mini-game), `RP.loadSlot(n)` (same path as `RP.restore`;
refused while busy), `RP.pickSlot("save"|"load")` (in-game picker → n or null), `RP.slotUI(box, mode, done)` (the list,
drawn into any element; the title uses it). Malformed stored JSON reads as an empty slot. Test: `node tests/saveload.mjs --page <build>`.

**Layout notes**: on a touch screen in landscape (`(pointer: coarse)`, not portrait) `layout()` sets `body.t` and the
frame grows from 640×360 to 640×422 (sentence line 38 px, panel 128 px) so the sentence-bar buttons, verbs and dialogue
choices stay ≥ 32 css px once scaled. The scene is still 640×256. While the game is hidden (`RP.hideGame(true)`: title,
arcade) the `#toast` host moves to `<body>` as a fixed strip so title-screen toasts are visible; it returns to the frame
on `RP.hideGame(false)`.

## Paint kit

`src/core/paint.js` is the room-painting toolbox. It is a classic script (no modules). Load it after `src/core/util.js`:

```html
<script src="src/core/util.js"></script>
<script src="src/core/paint.js"></script>
```

Everything lives on `RP.PK`. Rooms are painted **once** onto a 640x256 canvas context and cached. The kit is verified in
`tools/paint-gallery.html` (12 sample scenes; `node tools/shot.mjs tools/paint-gallery.html out.png 1400 4200 800`).

### Contract (read this first)

* **Signature.** Every helper is `PK.name(c, ...args)`; `c` is a `CanvasRenderingContext2D`. Position args are `x, y` = **top-left**
  of the object unless the table says otherwise (exceptions: `streetlamp` = pole base centre, `discoBall`/`glow` = centre,
  `lightCone` = apex centre-top, `manhole` steam rises above y, `window` sill/bars overhang 4 px, `stoop` railing rises 28 px above y).
  The last argument is an options object `o` (always optional). `undefined` options use the defaults listed below.
* **Integer pixels only.** All drawing is integer `fillRect` (alpha is used only for soft shadows / glows, always on whole pixels).
  Fractional input coordinates are rounded. No anti-aliasing, no paths (other than integer clip rects).
* **Deterministic.** Randomness comes from `RP.u.mulberry`. `o.seed` (number or string) picks the variation; if omitted the seed is
  derived from `x, y`, so the same call at the same position always paints the same pixels. Give two neighbouring props different
  `seed`s if you want them to differ.
* **Light from the upper left.** Shading uses `RP.u.ramp` (5-step hue-shifted ramp: deep shadow, shadow, base, light, highlight).
  Paint objects in their **lit, daytime-neutral colours**; the engine multiplies a light map afterwards.
* **Emissive return values.** Helpers that make light (neon, screens, lit windows, lamps, glows, LED walls...) **return an array of
  integer rects `[[x,y,w,h], ...]`** of pixels that must stay bright at night. The engine should re-draw those rects from the
  un-lit canvas after applying the light map. Glow halos are included in the arrays (they are dithered pixels). Helpers that are
  never emissive return `undefined`. Large flat screens (ledWall, departuresBoard) return one rect for the whole screen.
  `PK.truss()` also sets `.lights = [{x, y, color}]` on the returned array (fixture lens positions, to aim `lightCone`).
* **Layer by painting order** (back to front). Floors/walls first, then furniture, then emissive extras. Props that stand on the
  floor draw a small ground contact shadow; paint them in back-to-front order.
* **Surface helpers** (`plaster`, `brick`, `planks`, ...) paint exactly the rect you give them (`w`/`h` default to the right/bottom
  screen edge if omitted).
* **Performance.** Each helper is a few ms (the whole 12-scene gallery paints in well under a second). No `getImageData` is used.
* Colours are `"#rrggbb"` strings (6 hex digits; `RP.u.mix` does not parse short hex).

### Shared palettes and sizes

| Export | What |
|---|---|
| `PK.paletteNight` | Moody NYC-at-night colours: `wall, wallLight, wallDark, ceiling, trim, plaster, brick, brickDark, mortar, floor, wood, woodLight, woodDark, metal, metalLight, metalDark, chrome, concrete, asphalt, sidewalk, curb, tile, tileDark, carpet, leather, fabric, sky` (array of 6 gradient stops), `glass, ink, paper, white, neonPink #ff3fa4, neonCyan #39d0ff, neonViolet, neonGreen, neonAmber, neonRed, neonYellow, neonBlue, sodium #ff9a3a, sodiumLight, lamp, screen, ledGreen, ledAmber, ledRed, skin` (5 tones), `accent` (6 colours). |
| `PK.paletteDay` | Same keys, believable daylight values (lighter walls, blue `sky` stops, warmer wood). |
| `PK.ramp(hex)` | Alias of `RP.u.ramp`: `[deepShadow, shadow, base, light, highlight]`. |
| `PK.sizes` | Default footprints `{name: [w, h]}` of the solid artwork when the helper is called with default args (`plant1/2/3`, `cdj1/2/3`, `mixer2/4`, `lampFloor`, `turntableBudget` are variants). Use it to stand props on a floor line: `PK.hydrant(c, x, floorY - PK.sizes.hydrant[1])`. |
| `PK.version` | `"1.0"` |
| `PK.util` | Internal building blocks (advanced): `rng, ri, pk, thr, sh, li, hue, lum, inkFor, AR, AP, clip, rr, outline, bev, paintFn, dshade, dmix, noise2, gradient, cylV, cylH, ball, blob, ring, groundShadow, haloPts, fitScale, HL, VL`. |

---

### 1. Gradients, speckle, shadows

| Call | Defaults | Returns | Description |
|---|---|---|---|
| `gradV(c,x,y,w,h,colors,{dither})` | `dither=1` | - | Vertical multi-stop gradient with Bayer-dithered band edges. `colors` = array of hex (equally spaced bands) or `[[t,hex],...]` stops with `t` 0..1. `dither` 0 = hard bands, 1 = fully dithered ramp, in between = narrower dither zone. |
| `gradH(c,x,y,w,h,colors,{dither})` | same | - | Horizontal version. |
| `speckle(c,x,y,w,h,colors,density,seed)` | `density=0.05` | - | Random single-pixel noise (`colors` = hex or array, `density` = fraction of pixels). |
| `contactShadow(c,x,y,w,h,{alpha})` | `alpha=0.55` | - | Soft dithered elliptical floor shadow filling the given box. |

### 2. Surfaces

All take `(c,x,y,w,h,o)`. `w,h` default to the screen edge.

| Call | Options (default) | Returns | Description |
|---|---|---|---|
| `plaster` | `base "#8c7590"`, `seed`, `stains 2` (water drips), `cracks 2`, `patches 3` (repair patches) | - | Old painted wall: mottled dither, grain, pits, ceiling darkening, stains, cracks, patches. |
| `brick` | `base "#8a4a3e"`, `mortar "#a09090"`, `bw 14`, `bh 6`, `worn 0.25`, `seed` | - | NYC running-bond brick: per-brick colour variation, lit top / shaded bottom edges, chips, soot, efflorescence. |
| `planks` | `base "#8a5a3e"`, `seam` (deep shade), `horizonY` (default `y - 0.9h`), `plankH` (bottom row height), `seed` | - | Wood floor in perspective: rows grow toward the viewer, butt joints, grain, knots, nails, far-end darkening. |
| `tiles` | `a "#c8c4d4"`, `b`, `grout`, `size 36` (tile width at the bottom edge), `checker` (default true if `b` given), `horizonY`, `vx` (vanishing x, default centre), `persp 1` (0 = no column convergence), `squash 0.34`, `seed` | - | Perspective floor tiles, checker or plain, glossy edge highlights. |
| `wallTiles` | `base "#d9d5df"`, `grout`, `size 12` (tile width; height = size/2), `band` (`true` or `{y,h:9,a,b,style:"key"|"check"|"stripe"}`; `y` relative to the top), `seed` | - | Glossy subway-style tiles in running bond, diagonal glaze sheen, grime, optional mosaic band. |
| `concrete` | `base "#7a768a"`, `panelH 36`, `seed` | - | Poured concrete: mottling, formwork seams, tie holes, stains, cracks. |
| `asphalt` | `base "#363244"`, `lines` (`"double"`, `"dashed"`, `"dashedY"`, `"edge"` or an array), `crosswalk` (`true` or `{x,w}`), `seed` | - | Street asphalt: gravel, repair patches, tar cracks, optional road markings. |
| `sidewalk` | `base "#8c88a0"`, `curbY` (default `y+h-12`; slabs above, curb below), `gum` (count, default `w/40`), `seed` | - | NYC sidewalk slabs with seams, cracks, mica sparkle, stains, gum, and a granite curb. |
| `carpet` | `pattern "club"|"hotel"|"stripes"|"argyle"|"stars"|"plain"` (`"club"`), `base`, `accent`, `colors` (club confetti), `stripe`, `seed` | - | Fibre carpet with 90s club confetti, hotel lattice, etc. |

### 3. Sky, city, windows, street

| Call | Options (default) | Returns | Description |
|---|---|---|---|
| `sky(c,x,y,w,h,o)` | `time "night"|"dusk"|"day"|"dawn"` (`"night"`), `stars` (`true` or count; default by time), `moon` (default true at night; `{x,y,r}` to place), `sun` (`true`/`{x,y,r}`), `clouds` (default true except night; number = count), `colors` (custom gradient stops), `seed` | - | Dithered sky gradient with stars, moon with halo, optional sun, shaded clouds. |
| `skyline(c,x,y,w,h,o)` | `night false`, `layers 2` (far to near, haze on far ones), `spire false` (+ `spireX`, `spireColor`), `seed` | emissive (lit windows, aircraft lights, spire floodlight) | Buildings stand on the bottom edge `y+h`: water towers, antennas, setbacks, windows, atmospheric haze. |
| `bridge(c,x,y,w,o)` | `night false`, `h` (tower height above the deck, default `0.3*w`), `color`, `seed` | emissive (deck, cable, tower lights) | Williamsburg-style suspension bridge. `x,y` = left end of the deck line; towers rise above, truss below. |
| `window(c,x,y,w,h,o)` | `view "city"|"brick"|"airshaft"|"interior"|"none"` (`"city"`), `time "night"` (`"night"|"dusk"|"day"|"dawn"`), `blinds` (`true` or 0..1 fraction lowered), `bars false`, `open false` (lower sash raised), `frame "#d8d0e6"`, `frameW 4`, `sill "#e4dcef"`, `bridge` (city view, default true when `w>=80`), `lit true` + `curtain` (interior view = what you see into a lit/dark flat from the street), `seed` | emissive (lit windows / lit interior) | Double-hung window with frame, depth shadow, glass sheen. Default size 100x90. Sill overhangs 4 px at the sides and bottom. |
| `fireEscape(c,x,y,w,h,{color,floors,ladder,ladderSide})` | `w 90`, `h 112`, `floors` auto (about one per 34 px), `ladder true`, `ladderSide "right"` | - | Iron decks with railings, zig-zag stairs, drop ladder, cast shadow on the wall. |
| `streetlamp(c,x,y,{on,h,arm,flip,color})` | `on true`, `h 116`, `arm 24`, `flip false` | emissive (lens + big halo) | Cobra-head sodium lamp. **`x` = pole centre, `y` = ground** (draws upward). |
| `hydrant(c,x,y,{color})` | `"#c8322c"` | - | Fire hydrant, 20x20. |
| `trashBags(c,x,y,{colors,seed})` | 4 colours | - | Pile of tied bags with shine, junk and a rip, ~43x28. |
| `manhole(c,x,y,{w,h,steam})` | `w 36`, `h 10`, `steam` (`true` = 70 px, or a height) | - | Perspective cast-iron cover; steam rises above `y`. |
| `stoop(c,x,y,w,h,{steps,flip,stone,under})` | `w 120`, `h 80`, `steps 8`, `flip false`, `stone "#7a4a44"`, `under true` | - | Brownstone stoop in side view: stone-block steps, landing top-left at `(x,y)` (stairs descend right; `flip` mirrors), iron railing (rises ~28 px above `y`), areaway door underneath. |
| `awning(c,x,y,w,{colors,text,h,stripe,textColor})` | `w 120`, `h 26`, `colors ["#c0302c","#efe8d8"]`, `stripe 9` | - | Striped shop awning with scalloped valance and a lettering plate. |
| `scaffold(c,x,y,w,h,{levels,bay,net,shed})` | `w 160`, `h 120`, `shed true` (green sidewalk-shed roof), `bay 52`, `net false` | - | Pipe scaffold with planks and braces. |
| `subwayStairs(c,x,y)` | - | emissive (green globes) | Subway entrance with railings; 64x52 plus globe glow. |
| `mailbox(c,x,y,{color})` | `"#2f5ab0"` | - | USPS box, ~20x32. |
| `newspaperBox(c,x,y,{color})` | yellow | - | Newspaper vending box, 16x28. |
| `bike(c,x,y,{color})` | red | - | Parked bicycle with lock, ~48x31. |

### 4. Doors, shelves, retail, furniture

| Call | Options (default) | Returns | Description |
|---|---|---|---|
| `door(c,x,y,w,h,o)` | `w 48`, `h 118`, `color "#6a4a5e"`, `frame`, `panels 4` (0, 2, 4 or 6), `knob true`, `hingeRight false`, `peephole true`, `number` (string, brass plate; none by default), `sign` (string, paper plate, e.g. `"EXIT"`; none by default; `signY`), `metal false` (+`window false`), `open false` (+`inside`) | `[]` | Apartment door with raised panels, hinges, brass knob and lock; metal variant with push bar; ajar variant with dark room behind. |
| `shelf(c,x,y,w,h,{wood,items,rowH,seed})` | `w 100`, `h 80`, `items "boxes"`, one of `"records"|"bottles"|"boxes"|"books"|"cans"` | - | Wooden shelving unit filled with the chosen goods. |
| `recordBins(c,x,y,w,h,{seed,wood})` | `w 132`, `h 60` (one crate per ~44 px) | - | Record crates on a stand: receding sleeve tops, divider tabs with letters, leaning covers, price stickers. |
| `recordWall(c,x,y,w,h,{seed,cell,palette,header})` | `w 160`, `h 90`, `cell 22`; `palette` = array of 4-colour arrays | - | Face-out album covers (suns, portraits, rings, checkers, type...) on display ledges. |
| `counter(c,x,y,w,h,{top,front,panelW,rail})` | `w 120`, `h 34`, `top "#c8b090"`, `front "#7a4a32"`, `panelW 26`, `rail false` (brass foot rail) | - | Shop counter with overhanging top and panelled front. Top overhangs 2 px per side. |
| `cashRegister(c,x,y)` | - | emissive (display) | Beige register with key deck and drawer, 31x29. |
| `cooler(c,x,y,w,h,{lit,sign,frame})` | `w 72`, `h 98`, `lit true`, `sign "COLD DRINKS"` | emissive (header + glass) | Bodega fridge with glowing glass doors full of drinks (one door per ~34 px). |
| `bar(c,x,y,w,h,{stools,top,wood})` | `w 260`, `h 110`, `stools` (`true` = 3, or a count) | emissive (shelf LED strips) | Back bar with mirror and bottle shelves, wooden bar front, brass rail, optional stools. |
| `table(c,x,y,w,h,{color,top,round})` | `w 64`, `h 36`, `round false` | - | Four-leg table (or pedestal round table). |
| `chair(c,x,y,{kind,color,flip})` | `kind "wood"|"office"|"stool"`, 22x42, `flip` mirrors the facing | - | Chair. |
| `couch(c,x,y,w,{color,h,pillow,pillowColor})` | `w 110`, `h 0.42*w`, `pillow true` | - | Tufted three-cushion couch. |
| `bed(c,x,y,w,{color,h,sheet,frame,flip})` | `w 176`, `h 62`, `frame "metal"` (or `"wood"`), headboard on the left (`flip` = right) | - | Side-view bed with blanket, pillow and under-bed shadow. Pass `h:92` for a tall metal frame like the original bedroom. |
| `desk(c,x,y,w,h,{wood,top})` | `w 108`, `h 50` | - | Desk with drawer pedestal. |
| `lamp(c,x,y,{on,kind,color})` | `on true`, `kind "table"` (18x35), `"floor"` (20x74), `"desk"` (articulated), `color` = shade | emissive (shade + halo) | Lamp; when `on` lights its shade and halo. |
| `plant(c,x,y,{size,dead,pot,color})` | `size 2` (1: 30x28, 2: 50x47, 3: 75x69), `dead false` | - | Potted plant with shaded leaves (or dead drooping brown). |
| `tv(c,x,y,{on,content,ears,w,h,color})` | `on false`, `content "static"|"bars"|"news"|"blue"`, 44x34 | emissive (screen + halo) when `on` | CRT TV; `ears:true` adds rabbit ears (they rise above `y`). |
| `laptop(c,x,y,{on,w,h,color,screen})` | `on false`, 30x22 | emissive when `on` | Laptop with sticker and keyboard. |
| `poster(c,x,y,w,h,{seed,title,titleLines,lines,palette,border,tape})` | `w 40`, `h 56`, `lines ["SAT 10PM","DJ ???"]`, `palette` = `"neon"|"paper"|"mono"|"sunset"` or `[bg,a,b,c]` | - | Gig poster/flyer: motif (orb, sun bars, stripes, skyline, rings), auto-fit 3x5 pixel-font title (`titleLines` forces line breaks), small print, tape, creases. |
| `frame(c,x,y,w,h,{color,thick,mirror,kind,palette})` | `w 26`, `h 32`, `kind "landscape"|"portrait"|"abstract"`, `mirror false` | - | Picture frame with mat and tiny artwork, or a mirror. |
| `clock(c,x,y,{d,hour,min,color})` | `d 18`, `hour 10`, `min 10` | - | Round wall clock. |
| `radiator(c,x,y,w,h,{color})` | `w 80`, `h 34` | - | Cast-iron radiator with valve. |
| `pipe(c,x,y,len,{dir,r,color,joint,brackets})` | `len 60`, `dir "v"` (or `"h"`), `r 4` (thickness), `joint 44` | - | Shaded pipe with flanges, rust drips and brackets. |
| `vent(c,x,y,w,h,{color})` | `w 26`, `h 16` | - | Wall grille. |
| `sink(c,x,y,{w,color})` | `w 28` (28x39) | - | Pedestal sink with taps. |
| `toilet(c,x,y,{color,flip})` | 30x36, faces right | - | Side-view toilet with tank. |

### 5. Office

| Call | Options (default) | Returns | Description |
|---|---|---|---|
| `officeCubicle(c,x,y,w,h,{color})` | `w 132`, `h 88` (footprint 136x88 incl. the 12 px side panel) | emissive (monitor) | Fabric cubicle with CRT, keyboard, phone, mug, pinned notes. |
| `copier(c,x,y)` | 56x46 | emissive (panel) | Office copier. |
| `waterCooler(c,x,y)` | 18x46 | - | Water cooler with blue jug. |
| `vendingMachine(c,x,y,{w,h,color,sign})` | `w 40`, `h 66`, `sign "SNACKS"`, red | emissive (header, glass, display) | Glowing snack machine. |
| `microwave(c,x,y,{on,color})` | `on false`, 26x15 | emissive (display; window when `on`) | Microwave. |

### 6. DJ gear and studio

| Call | Options (default) | Returns | Description |
|---|---|---|---|
| `turntable(c,x,y,{model,platterColor,record,label,mat})` | `model "technics"` (silver, 70x31) or `"budget"` (62x28); `record true`; `label "#e0368f"` | emissive (target LED) | Direct-drive deck with platter, record, tonearm, pitch fader. |
| `cdj(c,x,y,{tier,screenOn})` | `tier 2` (1: 46x28 LCD only, 2: 52x30 small screen, 3: 58x32 waveform screen + LED jog ring), `screenOn true` | emissive (screen, jog LEDs, buttons) | CDJ-style media player. |
| `mixer(c,x,y,{channels,rotary,xf})` | `channels 2` (width `13*channels+14`, 30 high), `rotary false`, `xf` = crossfader offset in px | emissive (VU LEDs) | DJ mixer with EQ knobs, VU meters, faders or rotaries. |
| `djBooth(c,x,y,w,{gear,mixer,lights,logo,frontH,tier,model})` | `w 230`, `gear "cdj"|"turntable"` (`"cdj"`), `mixer "2ch"|"4ch"|"rotary"` (`"2ch"`), `lights true` (neon strip), `logo "RE:PARTEE"` (`false` = none), `frontH 36` | emissive | Complete booth: 2 decks + mixer on a table with scrim-cloth front panel. Gear top at `y`; total height 74 (32 gear + 6 slab + 36 front). Spare table space gets a laptop and headphones. |
| `speakerStack(c,x,y,w,h,{color})` | `w 44`, `h 92` | - | PA stack: sub + top cab with perforated grille and cones. |
| `monitors(c,x,y,{krk,pair,gap,w,h})` | `krk false` (true = yellow woven cone), 26x44; `pair true` draws a second one `gap` (120) px to the right | - | Studio monitor speaker(s). |
| `studioDesk(c,x,y,w,h)` | `w 250`, `h 90` (`y` = top of the monitors) | emissive (pad LEDs, screens, rack LEDs) | Desk with two KRK monitors, 61-key synth, MPC-style pads, laptop, rack, sub. |

### 7. Nightclub and stage

| Call | Options (default) | Returns | Description |
|---|---|---|---|
| `neon(c,text,x,y,color,{scale,tube,glow,strength,glowR,spacing,off})` | `scale 2` (pixel size of the 3x5 font cell), `tube` (tube thickness, default = `scale`), `glow true`, `strength 1`, `glowR` (halo radius), `off` = array of letter indexes that are burnt out | emissive (tubes + dithered halo) | Neon tube lettering: bright core, saturated body, dark backing, dithered glow. Diagonal font joints are bridged so letters read as one tube. |
| `neonLine(c,pts,x,y,color,{tube,closed,glow,strength,glowR})` | `tube 2` | emissive | Neon tube along a polyline (`pts` relative to `x,y`, e.g. lightning bolts, arrows, outlines). |
| `glow(c,x,y,r,color,{strength,ry})` | `strength 1` | emissive (halo pixels) | Dithered radial halo centred on `x,y` (`ry` for ellipses). |
| `lightCone(c,x,y,topW,botW,h,color,{alpha,core,lens})` | `alpha 0.5`, `core 0`, `lens true` | emissive | Dithered, alpha-blended beam. `x` = centre of the apex at the top, `y` = top. |
| `discoBall(c,x,y,r,{string,colors})` | `r 14`, `string 14` (hanging line length) | emissive (sparkling facets, glints) | Mirror ball. `x,y` = centre. |
| `truss(c,x,y,w,h,{lights,color})` | `w 200`, `h 12`, `lights` = `false` (none), `true` (1 per 36 px), a count, or an array of colours | emissive (lenses + halos); **`.lights`** = `[{x,y,color}]` | Box truss with clamps and optional hanging par cans. Aim beams: `t.lights.forEach(l => PK.lightCone(c,l.x,l.y,6,140,140,l.color))`. |
| `stage(c,x,y,w,h,{deck,steps,trim,wedges})` | `w 420`, `h 64`, `steps false`, `trim true` (cyan LED lip), `wedges true` | - | Stage: scuffed deck with gaffer-tape marks, lip, pleated skirt, monitor wedges, cables. 40 % deck, 60 % front. |
| `ledWall(c,x,y,w,h,{pattern,palette,panel,seed})` | `w 200`, `h 100`, `pattern "waves"|"grid"|"equalizer"|"sunburst"|"plasma"|"rain"|"stripes"|"rings"` (random by seed), `palette` 4 colours, `panel 32` | `[[x,y,w,h]]` | LED video wall of 2x2 px cells with cabinet gaps and bezel. |
| `crowdSilhouettes(c,x,y,w,h,{seed,colors,density,rim,rows})` | `w 300`, `h 70`, `colors` 3 shades back to front, `density 0.88`, `rim ["#ff3fa4","#39d0ff"]`, `rows` auto | emissive (phones, glow sticks) | Static background crowd: heads, hair, caps, raised arms, rim-lit by the stage. Fills down to `y+h`. |
| `barricade(c,x,y,w,{panel,color,sign,text})` | `w 120`, height 24 (+5 feet), `panel 40`, `sign true`, `text "STAGE"` | - | Interlocking steel crowd-barrier panels. |

### 8. Travel

| Call | Options (default) | Returns | Description |
|---|---|---|---|
| `departuresBoard(c,x,y,w,h,{rows,title})` | `w 200`, `h 74`, `title "DEPARTURES"` | `[[x,y,w,h]]` (screen) | Amber flight board with column headers and coloured status text, scanlines. |
| `airportSeats(c,x,y,w,{color})` | `w 120` (one seat per ~30 px), 40 high | - | Connected terminal seats on a chrome beam. |
| `planeWindow(c,x,y,{view,shade,w,h,panel})` | `view "sky"|"night"|"wing"|"runway"|"clouds"` (`"sky"`), `shade` 0..1 (lowered shade fraction), 28x38 | emissive (the view area) | Oval cabin window. |
| `luggageCarousel(c,x,y,w,{bags,label})` | `w 220`, `bags` default `w/55`, `label "CAROUSEL 3"` | emissive (sign) | Baggage belt with suitcases; bags stand up to 17 px above `y`. |
| `hotelBed(c,x,y,w,{h,linen,runner,headboard})` | `w 150`, `h 78` | - | Front-view bed: tufted headboard, pillows, duvet, runner, bed skirt. |
| `suitcase(c,x,y,{color,w,h,handle,tag})` | `w 22`, `h 1.4*w`, `handle true` (+5 px above), `tag true` | - | Hard-shell rolling case. |

### 9. Transit

| Call | Options (default) | Returns | Description |
|---|---|---|---|
| `subwayPlatform(c,x,y,w,h,{name,tile,stripe,floor,seed})` | `w 640`, `h 256`, `name "BEDFORD AV"` | emissive (ceiling lights, tunnel signals) | The whole room backdrop seen from the near platform. Layout (fractions of `h`): tiled far wall + columns + name plaques + tunnel mouths down to 0.46; far platform lip with yellow line; track pit with ties, rails, third-rail cover; **near platform edge (yellow tactile strip) at `y+round(0.66h)`**; walkable concrete floor below it. |
| `subwayCar(c,x,y,w,{doorsOpen,lit,h,line,stripe,color})` | `w 280`, `h 92` (wheels reach `y+h+4`), `doorsOpen false`, `lit true`, `line "L"` (bullet), `stripe "#2f7ad8"` | emissive (lit windows / open doors, destination sign) | Stainless steel car side with windows full of straphangers. Park it in the pit so that `y+h` is about 3 px above the platform edge strip. |
| `turnstile(c,x,y)` | 38x38 | emissive (status lights) | MTA-style turnstile. |
| `bench(c,x,y,w,{back,wood})` | `w 90`, `back true` (34 high, else 22) | - | Wooden slat bench on metal legs. |

### 10. Small extras

| Call | Options (default) | Returns | Description |
|---|---|---|---|
| `baseboard(c,x,y,w,{h,color})` | `w 640`, `h 9`, `"#5a4058"` | - | Moulded wall-floor trim with scuffs, nails and floor shadow. |
| `rug(c,x,y,w,h,{colors,shape})` | `w 120`, `h 30`, `colors [base,border,accent]`, `shape "oval"` (or `"rect"` as a trapezoid with fringe) | - | Floor rug in perspective. |
| `bulb(c,x,y,{len,on,glowR})` | `len 22`, `on true`, `glowR 34` | emissive | Hanging bare bulb on a cord from `x,y` (ceiling). |
| `fluorescent(c,x,y,w,{on})` | `w 80`, `on true` | emissive | Ceiling tube light with cool glow. |
| `exitSign(c,x,y)` | 25x11 | emissive | Green EXIT sign. |
| `crate(c,x,y,{color,w,h,records})` | `"#2f62b8"`, 36x40 with records | - | Milk crate full of records. |
| `trashCan(c,x,y,{color,full,w,h})` | 20x28, `full false` | - | Steel street trash can, optionally overflowing. |
| `pizzaBox(c,x,y,{w})` | 42x14 | - | Flat pizza box. |
| `cardboardBox(c,x,y,w,h,{color})` | `w 26`, `h 20` | - | Taped moving box. |

---

### Recipes

```js
const PK = RP.PK, em = [];                       // collect emissive rects for the engine
PK.plaster(c, 0, 0, 640, 166, { base: PK.paletteNight.wall, seed: 7 });
PK.baseboard(c, 0, 163, 640);
PK.planks(c, 0, 172, 640, 84, { base: PK.paletteNight.wood });
em.push(...PK.window(c, 216, 30, 120, 94, { time: "night" }));
PK.bed(c, 12, 118, 182, { h: 92 });
em.push(...PK.lamp(c, 98, 138, { kind: "desk" }));

// club: aim beams from the truss fixtures
const t = PK.truss(c, 40, 8, 560, 12, { lights: 8 }); em.push(...t);
t.lights.forEach(l => em.push(...PK.lightCone(c, l.x, l.y, 6, 140, 140, l.color)));
```

Engine side (what the gallery does): snapshot the canvas, multiply a tint, then `drawImage` each emissive rect back from the
snapshot (`ctx.drawImage(snap, x,y,w,h, x,y,w,h)`).

Gotchas:

* `RP.u.txt` etc. need integer positions; the kit rounds for you, but your own calls to `txt` should pass integers.
* Alpha is used for halos and shadows, so do not paint helpers onto a canvas whose `globalAlpha` you rely on being 1 afterwards
  (the kit restores it, but `fillStyle` is left changed, as with any drawing call).
* `window()` footprints: frame `x..x+w`, `y..y+h`; sill extends 4 px past both sides and 4 px below `y+h`.
* `subwayPlatform` and `stage` are big; call them once per room.

## Art and writing style

### Look

Early-90s VGA point-and-click (The Secret of Monkey Island, Monkey Island 2, Maniac Mansion,
Zak McKracken), redrawn at 640×256 logical pixels. Everything is drawn in code.

- **Pixels only.** Integer `fillRect`s via `RP.u` (R, P, ell, line, poly, txt) and the paint kit
  `RP.PK` (see docs/GUIDE.md#paint-kit). No anti-aliasing, no CSS gradients in scenes, no blur.
- **Ramps, not single colors.** For any surface use `RP.u.ramp(base)` → [deep, shadow, base,
  light, highlight]. Shadows lean violet, highlights lean warm. Top edges catch light (1px light),
  bottom edges sit in shadow (1px deep), objects cast a dithered shadow on the floor/wall.
- **Bayer dithering** (`RP.u.bayer(x, y)`, 0–15) for gradients, sky, glows, fog, worn paint.
- **Texture everything a little:** speckle walls, grain on wood, cracks, stains, posters, flyers,
  stickers, tags. NYC is layered: graffiti, gum, pipes, fire escapes, scaffolding, trash bags.
- **Composition:** a back wall (y 0–165), floor (165–256) with perspective rows, mid-ground props
  that the kid can walk in front of (depth-sorted `sprites` by their base y), and occasional
  foreground elements (`drawFront`). Leave a clear walkable band (y≈205–252). Put the important
  hotspots where they're easy to click.
- **Light is the mood.** Every room defines `light`: an ambient color (night = deep violet/blue,
  day = warm grey) plus light pools (lamps, neon, windows, screens), `halos` for bulbs/neon, and
  `rims` for colored club light. Characters pick it up automatically (Monkey Island-style shading,
  rim light, cast shadows). Return emissive rects from `paint()` for screens/neon/windows so they
  stay bright.
- **Motion:** blinking neon (`fx: blink`), dust in light beams, steam from manholes, haze and
  sweeping beams in clubs, rain outside, flickering TV, passing headlights. Respect reduced motion
  (engine handles strobes/beams).
- **Palette anchors:** neon pink `#ff3fa4`, cyan `#39d0ff`, amber `#ffc44d`, lime `#9be15d`, night
  violets `#140c34 → #6e2a6e`, sodium street orange `#ffb04a`, brick `#8a3a2a`.
- **Text in the scene** uses the 3×5 pixel font (`RP.u.txt`, `txtC`, scale 1–3). Signs should name
  fictional places (Nowhere, Deep Cuts, Sal's, Synergex, Halcyon Room, Halle Neun, Harbor Lights).
  Record sleeves/posters may show real artist/label names.

### Characters

Defined with `RP.chars.define` (see the Engine API section above). Pick distinct silhouettes: build, hair,
hats, accessories, a signature color. NYC is diverse; vary skin tones, ages, body types and
styles. Give every speaking character a `voice` color. Use `expr` ("angry", "happy", "sad",
"surprised", "worried") on actors for comedic beats: `RP.actor("dante").expr = "worried"`.

### Writing

- Short lines (≤ 110 characters per speech line; split long thoughts into several lines).
- The kid is dry, self-deprecating and observant. Jokes land on the kid, the city, the industry
  and the fictional characters — never on real people.
- Each hotspot: a specific, funny Look line; custom lines for at least the plausible wrong verbs.
- Running gags: Dante's "next week", Marcus's "plus three", Kosmo getting your name wrong, Eddie's
  "two-time deal", Lou and 1993, Mr. Whiskers, Gerald the plant.
- Real facts are delivered casually and correctly ("Trax Records, Chicago, 1987."). If a fact isn't in
  the data, don't state it.
- Use American English, NYC flavor, no slurs, no real-person gossip.

## Mini-games

Eight mini-games in the story, each a module in `src/minigames/<id>.js`. Eight more are retired: their code is in
`src/minigames/retired/` (left out of the build) and their rows below are marked *retired*; the story replaces them with
short scenes. Acts call them with
`const res = await RP.mg.play(id, params)`. The Mini-Game Arcade (title screen, EXTRAS, then MINI-GAMES) calls them with
`{ arcade: true, difficulty: 2 }`, so **every param is optional** and each game must invent
sensible defaults (usually real records picked from `RP.data.records`).

Reference implementation: `src/minigames/beatmatch.js`.

### Module contract

```js
RP.mg.register("crowdRead", {
  title: "crowd.Read",          // lowercase-dot-Camel name shown in the header and arcade
  order: 3,                     // arcade order
  desc: "One line for the arcade menu.",
  auto(params, S) { return { ok: true, score: 80, ... }; },   // instant result for headless tests
  async play(host, params) { ... return { ok, score, ... }; }
});
```
`host` (created by the engine; the overlay is cleaned up for you when `play` resolves):
- `host.root` — your container (inside a full-screen overlay styled with `.mg`); `host.ov` — the overlay
- `host.header(title, sub)` — standard title bar; `host.button(text, onClick, cls)`
- `host.el(tag, attrs, parent)` — element helper (`attrs.text`, `attrs.html`, `attrs.cls`, `onclick` ...)
- `host.raf(fn)` — animation loop until `fn` returns false or the game ends
- `host.timeout(fn, ms)`, `host.interval(fn, ms)`, `host.onKey(fn)`, `host.onKeyUp(fn)`, `host.cleanup(fn)` — all auto-removed
- `host.rec(id)` → record object; `host.sleeve(ctx, record, x, y, size)` → paints a record sleeve
- `host.sfx(name)`, `host.audio` (= `RP.audio`), `host.S` (game state, read it), `host.params`

Shared CSS classes (in `src/style.css`): `.mg-head .mg-logo .mg-sub .mg-panel .mg-msg .mg-say .row .spacer .big .ok .bad .btn .btn.primary .kbtn .blend`
and the color variables `--pink --cyan --lime --amber --fg --muted --line --ok`. Fonts: `var(--ui)` (VT323), `var(--logo)` (Press Start 2P).
Put game-specific CSS in a `<style>` you inject once (see beatmatch.js).

### Quality bar

- Looks like a 1990s pixel-art game screen: draw scenes/sprites on canvases at low resolution with
  `image-rendering: pixelated` (add class `px`), integer pixels, Bayer dithering (`RP.u.bayer`),
  hue-shifted ramps (`RP.u.ramp`). You may draw characters with `RP.chars.draw(ctx, {id|def, x, y, face, act, frame}, {lx, rim})`
  — crowds via `RP.chars.random(seed)`.
- Fun in 1–3 minutes, readable rules on screen, a clear win/lose state, a score 0–100.
- Real records: show artist – title (label, year) wherever a record appears. Use `record.bpm`,
  `record.energy` (1–5), `record.genre`, `record.vibe`, `record.rarity`, `record.price`.
- Sound via `RP.audio` (loops for music: `RP.audio.recordLoop(rec)`, `RP.audio.loop({...})`; stop
  them in `host.cleanup`). Must work silently when there's no AudioContext.
- Controls: mouse/touch AND keyboard. Works at phone width (≥ 340 px wide, portrait) and on desktop.
- `prefers-reduced-motion`: no flashing/strobe.
- Always offer a way out (a "LEAVE"/"GIVE UP" button) that resolves `{ ok: false }`.
- `difficulty` 1–5 scales time limits, tolerances and opponents.
- Never throw. Don't touch the DOM outside `host.root` (except a one-time `<style>` and transient
  `.blend` flashes on `document.body`).

### The mini-games (ids, params, results)

| id | title | used in | params (all optional) | result |
|---|---|---|---|---|
| `beatMatch` | beat.Match | 1, 4, 5 | `a, b` record ids; `caller` (phone framing); `difficulty`; `tolerance`; `offset` (BPM that deck B starts off deck A; default: B starts at its own record's BPM when the pitch fader can reach it) | `{ok, score, time}` |
| `crowdRead` | crowd.Read | 1, 3, 4, 5 | `records: [ids]` (the set you can play); `crowd: "empty-bar"|"house"|"techno"|"festival"|"loft"`; `rounds` (4); `goal` (energy target); `special: [ids]` (records the story calls special; a white label always is: it lands once the floor is warm); `difficulty`; `venue` label | `{ok, score, played: [ids], peak}` |
| `setTime` | set.Time | *retired* | `scenario: "opener"|"follow-legend"|"overrun"|"closing"`; `records`; `followName` ("Kosmo Delacroix"); `minutes`; `start` (clock, e.g. "23:52"); `overrun` (minutes the act before you runs over, capped at half the slot); `headline`; `manager`/`managerId`; `promoter` (name, default "Dante"), `promoterId` (character to draw), `promoterPronoun` ("he"/"she"/"they"); `difficulty` | `{ok, score, reason}` (`reason`: `floor`, `no-records`, `early` or `score`) |
| `playlistOrder` | playlist.Order | *retired* | `records: [ids]` (pool); `slots` (6–10); `arc: "warmup"|"peak"|"journey"|"closer"`; `difficulty` | `{ok, score, order: [ids]}` |
| `goDigging` | go.Digging | 1, 3 | `store` ("Deep Cuts"); `budget` ($); `bins: [{label, records:[ids]}]`; `want: {vibe?, genre?, maxPrice?, id?}`; `wallet` (total cash, shown beside the budget); `budgetNote` (what the rest is for); `difficulty` | `{ok, score, bought: [ids], spent}` |
| `crateDigging` | crate.Digging | *retired* | `records: [ids]` (the collection; junk + gems); `budget`; `time`; `owner`, `seller`, `place` (story text; arcade default is a generic Queens estate sale); `difficulty` | `{ok, score, keep: [ids], sold: [ids], profit}` |
| `recordHunt` | record.Hunt | *retired* | `target` record id; `clues: [strings]` (with two or more, the right spot needs two different ones); `places: [{id,label,hint,found?,where?}]` (`where` = the reveal line, "On the left platter, under the dust sheet"); `difficulty` | `{ok, score, found: bool}` |
| `buyGear` | buy.Gear | 2, 3, 5 | `slot` ("turntables"…); `options: [gearIds]`; `seller` ("Eddie Two-Times"); `budget`; `wallet` (your real cash, default the game's money; the header reads "BUDGET (of your $x)" when it differs); `scams` (# of broken listings); `asks: {gearId: $}` (fixed asking prices); `flaws: [per listing: "ok", "cosmetic" or a fault]` (scripted listings); `difficulty` | `{ok, score, bought: gearId|null, paid}` |
| `makTracks` | mak.Tracks | 4 | `sample` (record id to sample, e.g. "white_nyc93"); `bpm`; `genre`; `difficulty`; `collab` ("Lou") | `{ok, score, title, track: {name, title, bpm, pattern}}` (`title` = the name the player typed) |
| `getFollowers` | get.Followers | *retired* | `days` (time budget); `start` followers; `goal`; `difficulty` | `{ok, score, gained}` |
| `promoterTalk` | promoter.Talk | 2, 4 | `promoter` (name), `promoterPronoun` ("they" by default, "he" for Vic), `charId` (character id to draw), `ask` ("a monthly", "your fee"), `patience`, `difficulty` | `{ok, score, deal: {...}}` |
| `guestList` | guest.List | *retired* | `capacity`, `requests` (count), `vip` names, `venue` (title; default "THE LOFT"), `difficulty`. Turning away a legit guest when there is no room is a correct call; a line shows free spots and spots held for VIPs still due | `{ok, score, admitted, angry}` |
| `soundCheck` | sound.Check | 2, 5 | `faults: ["ground-hum","dead-channel","feedback","blown-tweeter","wrong-input"]`; `time`; `stage` ("loft"/"festival"); `tech` (the crew member who talks to you, "Mo (FOH)"); `rotary` (true: level knobs instead of faders, as on the Taula; default on at the festival when the player's mixer is rotary); `difficulty` | `{ok, score, fixed: n}` |
| `afterParty` | after.Party | 2 | `needs: {people, location, sound}`; `contacts` (names); `time`; `difficulty` | `{ok, score, guests}` |
| `clubDrama` | club.Drama | *retired* | `scenario: "rival"|"promoter"|"friend"|"backstage"|"ego"`; `rival` (name); `venue` ("Halcyon Room"); `boss` (rival: who runs the room); `slot` (ego: your set, "11:45 PM"), `rivalSlot` (ego: his), `manager` (ego: his manager, unnamed if absent), `nameDrop` (ego: who signed the running order); `difficulty` | `{ok, score, outcome}` |
| `lastTrain` | last.Train | *retired* | `from`, `to` (labels); `battery` (%); `money`; `carrying: "records"|"turntables"|"suitcase"`; `mode: "subway"|"airport"`; `start` (minutes after midnight; last trains move with it); `fromStation`/`toStation` (the map station a label stands for, e.g. "Halsey St" for "Bushwick (Apt 4C)"); `lineNames` (`{amber: "J"}`); `carryName` ("a bag of records"); `intro` (first line of the opening card); `difficulty` | `{ok, score, minutesLate}` |

#### Design notes per game

- **crowd.Read** — the floor is a pixel crowd seen from the booth; their mood/energy shows in how
  many dance and how hard. Each round you pick the next record from `records` (sleeves with real
  info); fit = how well its energy/BPM/genre matches what the crowd needs next (build gradually;
  don't drop the peak too early; a weird record can win or lose the room). A short loop of the
  chosen record plays (`RP.audio.recordLoop`). Bartenders dancing = win in act 1.
- **set.Time** — a time-pressure management game: a clock, the floor, and events ("the headliner
  is late", "the legend is still playing 20 min past his slot", "the floor is empty at 10 PM").
  Choices + timing (fade out, ride the filter, play a longer record, talk to the promoter).
- **playlist.Order** — drag/tap to arrange N records into slots; a live energy curve graph shows
  the arc; BPM jumps and genre clashes are penalized; harmonic info is NOT available (we don't
  have verified keys), so judge on BPM/energy/genre/vibe.
- **go.Digging / crate.Digging / record.Hunt** — flip through crates sleeve by sleeve (real
  records, the junk is real too: cheesy dollar-bin records), inspect condition, haggle with a
  budget, spot the gem. Hunt = follow clues across NYC spots on a little map.
- **buy.Gear** — inspect listings (real models from `RP.data.gear`); spot the broken one
  (warped platter, scratchy pitch fader, missing needle, "it was working this morning"); haggle.
- **mak.Tracks** — a 16-step sequencer + sampler: kick/clap/hat/bass rows + a chopped sample of the
  white label; play it with `RP.audio`; goals like "make the drop hit" (energy curve) and a
  collaborator (Lou) reacting.
- **get.Followers** — a week planner: spend days on posting/practice/digging/networking; random
  events (a clip goes viral, a hater, an algorithm change); reach the goal without burning out.
- **promoter.Talk** — a dialogue duel: pick lines; promoter has patience and interest meters;
  don't sound desperate; know their party (clues).
- **guest.List** — at the door with a clipboard: people arrive with claims ("I'm with the DJ",
  "plus three"), capacity is limited, VIPs must get in, friends must not all get in.
- **sound.Check** — signal-flow puzzle: cables from decks → mixer → amp → speakers, find the fault
  (ground hum, dead channel, feedback, blown tweeter, wrong input) before doors open.
- **after.Party** — logistics puzzle: recruit people (contacts on your phone), find a location,
  borrow a sound system, before the sun comes up.
- **club.Drama** — choose-your-response social puzzles with escalating stakes and humor.
- **last.Train** — a route puzzle on a pixel subway/airport map: battery drains, trains come and
  go, money is limited, the gear is heavy.

## Story bible

**Tagline:** From broke-ass bedroom DJ to festival headliner. One questionable decision at a time.

A humorous, sometimes gritty point-and-click adventure in the style of Maniac Mansion, Zak
McKracken and The Secret of Monkey Island. You play a broke, party-loving bedroom DJ in New York
City (the player picks a DJ name, `S.name`) who wants to become a world-famous superstar DJ.
Tone: funny, gritty, irreverent, nostalgic, distinctly NYC. Dark humor about surviving the city,
never mean-spirited toward real people.

### Rules every author follows

1. **Real music, real facts.** Records come from `RP.data.records` (verified real releases). Gear
   comes from `RP.data.gear`. Facts about real labels, venues and DJs come only from
   `RP.data.lore` or a record's `fact`. Never invent a release, a year, a chart position, a quote,
   or a story about a real person.
2. **Real DJs are cameos, not characters.** Only DJs with `cameoOk: true` in `RP.data.lore.djs`
   may appear on screen. Keep them brief, kind and generic ("Nice blend." / a nod / they're
   playing in the booth, digging in a bin, on a festival bill). No invented biography, no
   negative traits, no jokes at their expense, no romantic or drug content involving them, no
   claims about where they "always" go or what they "always" say. Deceased legends (Larry Levan,
   Frankie Knuckles, David Mancuso) are referenced respectfully in dialogue only, using lore facts.
   All the archetypes below (the ego superstar, the promoter who never pays, the shady seller...)
   are FICTIONAL characters.
3. **Venues where gameplay happens are fictional** (Nowhere, Deep Cuts, the Halcyon Room, Harbor
   Lights Festival...). Real historic venues (Paradise Garage, The Loft, Sound Factory, Shelter,
   Body & Soul) may be mentioned in dialogue with lore facts only.
4. **The hustle is comedy.** The survival missions are absurd, not glamorized: the "drug deal" is
   a bag of oregano; the hookup is for a shower and fades to black on a joke; plasma donation is
   played for awkward laughs. No graphic content, nothing involving minors, no slurs.
5. **No dead ends.** The player can never lose an item they still need or get stuck. Every puzzle
   has hints in dialogue. Time advances only on story beats.
6. **Every hotspot answers Look**, and the important ones have custom lines for wrong verbs.
   Wrong-verb humor is half the game.
7. **Puzzles make sense in NYC.** Fare costs money ($3 game fare), bodegas sell everything, the
   landlord never fixes anything, everyone is on their phone, promoters say "next week."

### The kid

Broke bedroom DJ living in apartment 4C in a Bushwick walk-up. Messy brown hair, black tee with a
smiley print, jeans, white sneakers (wardrobe evolves per act: headphones round the neck in act 2,
a jacket in act 3, a tour bomber in act 4, a stage outfit in act 5). Earnest, sarcastic, a little
self-destructive, genuinely loves records.

### Recurring cast (fictional, defined in `src/data/cast.js`)

| id | who | running gag |
|---|---|---|
| `lou` | Lou, the neighbor in 4B. Big, bald, cardigan. Went out "every Saturday, 1993." | Talks through the pipe hole. Gave you the white label "NYC 93" — it's his own unreleased track from 1993. |
| `dante` | Dante, promoter of Nowhere | "I'll pay you next week." Finally pays in act 5 (in a ridiculous currency). |
| `ray` | Ray, owner of Deep Cuts records | The record-store owner who knows everything. Gives you hints disguised as insults. |
| `marcus` | Marcus, your best friend | Always wants to be on the guest list, "plus three." |
| `kosmo` | Kosmo Delacroix, legendary DJ | Never remembers your name (calls you a different wrong name each act, eventually your real one in act 5). |
| `eddie` | Eddie Two-Times, gear seller with a van | Every deal is "a two-time deal." Sells working gear and broken gear side by side. |
| `twinkie` | Twinkie, after-hours regular | Knows everyone, remembers everything, never sleeps. Knows where the afters are. |
| `axl` | Axl Vanta, EDM superstar | Enormous ego. Rival in acts 4–5. |
| `jess` | Jess, your ex | Wants the USB with 4,000 photos of her cat, Mr. Whiskers. |

### Gear progression (real models, ids from `RP.data.gear`)

| act | decks | turntables | mixer | monitors |
|---|---|---|---|---|
| 1 | `pioneer_cdj_350` (entry-level, used) | — | `numark_m101usb` (crappy 2-channel) | `krk_rokit_5_g4` (yellow cones) |
| 2 | same | first pair: `at_lp120_usb` (bought from Eddie) | same | same |
| 3 | `pioneer_cdj_900` (used, from first paycheck) | `technics_sl_1210mk2` (from the estate collection) | `pioneer_djm_350` | `dynaudio_bm5_mkiii` |
| 4 | clubs abroad have `pioneer_cdj_3000` | `technics_sl_1210mk7` | — | — |
| 5 | `pioneer_cdj_3000` (your own) | `technics_sl_1210mk7` | **`can_electric_taula_4_mr`** — the hand-wired Barcelona rotary mixer | `dynaudio_core_47` |

### Level 1 — BEDROOM DJ (act1, owner: act 1 author)

Goal: **play your first gig at Nowhere.** Tuesday night → Wednesday → Saturday.
The bedroom (`bedroom`) is already built (`src/acts/act1/10_bedroom.js`) and covers threads
HOOK, MIXER, NEIGHBOR and the audition (beat.Match) and sleeping on the warped record.

Puzzle chart (canonical):

- **HOOK** A1 charge the dead phone (charger under the bed) → texts: Dante wants you to call and
  play him something; temp agency shift tomorrow at Synergex, Midtown.
- **MONEY** F1 $5 stuck to the pizza + bag of cans → F2 bodega can-deposit machine pays $2.40
  ($7.40 total, not enough) → F3 Smitty on the stoop asks you to drop a bag at Sal's Pizza, "no
  peeking." Peek: it's oregano. Sal pays $20 and a slice. (The "sell drugs" gag.)
- **RECORDS** B1 milk crate (Missing, Acid Tracks (warped), Mom's Winelight) → B2 sleep on Acid
  Tracks to flatten it (Tue → Wed) → B3 go.Digging at Deep Cuts: Ray points you at the dollar
  bins; the closer is CeCe Peniston "Finally" (`cece_peniston_finally`, $2 in the dollar bin) — or
  the player can choose another affordable closer. Ray gives you a Nowhere flyer with your name
  misspelled ("DJ What's-His-Name" or a mangled `S.name`).
- **MIXER** C1 channel 2 crackles → C2 desk drawer: cotton swabs + 100-proof vodka → C3 vodka swab cleans it.
- **NEIGHBOR** D1 Lou bangs on the wall → D2 talk through the pipe hole → D3 give Mom's Winelight;
  Lou gives you the white label "NYC 93".
- **AUDITION** A2 call Dante, beat.Match over the phone → booked: Saturday 10 PM opener; first hour
  vinyl, then tracks on a USB.
- **USB** E1 your only USB holds 4,000 photos of your ex's cat → E2 subway to Midtown (needs fare) →
  E3 Brenda guards the supply closet, wants a requisition form that has never existed → E4 burnt
  popcorn in the break-room microwave (press Popcorn twice) evacuates the floor → take a USB 3-pack.
  (The "swipe USB drives from temp office jobs" mission.)
- **CONVERGENCE** R1 back home, load tracks onto the new USB (laptop) → sleep until Saturday →
  A3 Nowhere door: Tank isn't letting you in (not on the list); show the flyer ("could be anybody"),
  then give Tank the slice → A4 crowd.Read: the vinyl hour with your four records (Missing, Acid
  Tracks, NYC 93, the closer), get the bartenders dancing → Dante: "Great set. I'll pay you next week."
  → `RP.completeAct`.

Rooms to build (ids): `a1_hall` (hallway/stairs, Lou's door 4B), `a1_stoop` (Smitty, street,
bodega entrance, subway stairs), `a1_bodega` (can machine, bodega cat, counter guy), `a1_sals`
(Sal's Pizza), `a1_subway` (platform, fare), `a1_synergex` (temp office: Brenda's desk, supply
closet, break room microwave — can be two rooms), `a1_deepcuts` (record store, Ray, bins),
`a1_nowhere_door` (Tank), `a1_nowhere` (club interior, booth with turntables, bartenders).
Hooks already present in the bedroom file: `RP.act1DoorExit(S)` (return the exit target for the
bedroom door), `RP.act1LaptopUse(S)`, `RP.act1BedUse(S)` (return non-false to override), and
`RP.act1BeforeSleep(S)`. Existing bedroom flags are listed at the top of that file.

### Level 2 — UNDERGROUND HUSTLER (act2)

Two weeks later. Dante still hasn't paid. Rent is due Friday and the landlord changed the lock on
4C ("temporary"). You're crashing on Marcus's couch in Bed-Stuy. Goal: **land a monthly slot at
"Basement Tapes," the warehouse party run by promoter Vic** (fictional), and buy your first pair
of turntables.

Survival missions to include (spec): find somewhere to crash; hook up with someone just to use
their shower (comedy, fade to black on a joke); sell plasma to afford equipment (the plasma center
pays in a prepaid card); sneak into a party; talk your way onto a guest list; convince a promoter;
borrow equipment you can't afford; Jess wants the cat USB back.

Threads (suggested — author refines):
- Crash & shower: Marcus's couch (his roommate hogs the bathroom) → a date with someone from the
  party scene for the shower → fresh enough for meetings.
- Money: plasma center (awkward paperwork comedy, needle-phobic kid, cookie and juice afterward)
  → $ for turntables.
- **buy.Gear**: Eddie Two-Times' van — pick the working pair (Audio-Technica AT-LP120-USB) and
  avoid the broken "bargain"; haggle.
- **guest.List**: Marcus's birthday house party — you're DJing, everyone wants on the list.
- **sound.Check**: the Bushwick loft party where the PA is broken — fix it before your set.
- **promoter.Talk**: convince Vic to give you the monthly without sounding desperate.
- **after.Party**: Twinkie knows a spot; get enough people, a location and a sound system.
- Lou mystery step: Lou admits "NYC 93" is his own track, recorded in 1993, never released.
- Cameo option: a real DJ (cameoOk) heard on the radio or seen on a flyer for a real long-running
  event from `RP.data.lore.events` (only as stated there).
Ends with the first Basement Tapes slot booked and turntables in the room. → act 3.

### Level 3 — CLUB DJ (act3)

Six months later. You have a Thursday residency at **the Halcyon Room** (fictional club in the
Lower East Side). Goal: **turn Thursday into Saturday** — earn the prime-time slot, build a
following, and develop your own sound.

Threads (suggested):
- **set.Time**: opening an empty floor (patience, low energy), then the night you have to follow
  Kosmo Delacroix (he doesn't remember your name).
- **playlist.Order**: build a set for the residency anniversary night.
- **club.Drama**: rival resident "DJ Brandon Shine" (fictional) sabotages your USB / takes your
  slot; a bartender feud; a sound guy who only responds to snacks.
- **record.Hunt**: Ray mentions a grail (pick a `rare` record from the catalog, e.g. Loose Joints
  "Is It All Over My Face" or Dinosaur L "Go Bang!"); track it across NYC via clues (flea market,
  a record fair, a collector).
- **crate.Digging**: buy a dead collector's whole collection from a Queens estate sale, sort the
  junk from the gems; the estate includes a pair of Technics SL-1210MK2s.
- **last.Train**: get home after a gig with your records, no money, and a dying phone.
- **get.Followers**: spend time promoting vs. practicing.
- Gear: CDJ-900s (first paycheck from Eddie), Dynaudio BM5 mkIII monitors, Technics 1210MK2s.
- Cameo option: a real DJ (cameoOk) digging at the record fair or playing a guest set at the club —
  you open for them. Respectful, brief.
Ends with the anniversary night and a first email from Ingrid Falk (Nachtwerk Booking), who books Halle Neun in
Berlin and will be in touch. → act 4 (six months later, her follow-up offer).

### Level 4 — TOURING DJ (act4)

Goal: **release a track and survive your first European tour.**
- **mak.Tracks**: remix Lou's "NYC 93" with Lou in your bedroom studio (Lou finally hears it on
  speakers again; emotional beat played straight, then undercut with a joke). Release it on your
  own tiny label ("Pipe Hole Records").
- **get.Followers**: the release blows up a little.
- **promoter.Talk** (booking negotiation): fee, flights, hotel, rider — don't get lowballed by
  "exposure."
- JFK airport: lost luggage — your record bag! — recover it before the flight (airport rooms).
- Berlin: a fictional warehouse club ("Halle Neun"); strict door; CDJ-3000s; **beat.Match** at
  higher difficulty; **crowd.Read** with a techno crowd (use techno/minimal records).
- **last.Train** variant: missed connection; get to the gig on time.
- Ego superstar Axl Vanta appears (shares a festival poster / steals your hotel room).
- Cameo option: a real Detroit/techno DJ (cameoOk) in the booth before you, a nod, "Nice record."
Ends with a festival offer: headline the Harbor Lights Festival back in NYC. → act 5.

### Level 5 — SUPERSTAR DJ (act5)

Goal: **headline Harbor Lights Festival** (fictional, on the waterfront).
- Buy the endgame setup: the **Can Electric Taula 4 MR** rotary mixer (hand-wired in Barcelona),
  Pioneer CDJ-3000s and Dynaudio Core 47s — via **buy.Gear** at the end-game level. The Technics
  SL-1210MK7s are already yours (bought with Halcyon money in Level 4).
- Manage your career: manager Margo Quist (since Berlin) calls, interviews, guest list chaos (Marcus "plus thirty").
- **club.Drama**: Axl Vanta tries to bump your slot.
- **sound.Check** on the main stage.
- **set.Time**: Axl runs over his set time; handle it.
- The headline set: **playlist.Order** → **crowd.Read** → **beat.Match** finale; Lou comes on stage
  for "NYC 93"; Kosmo finally says your name right; Dante pays you (in drink tickets).
- Real DJ cameos (cameoOk) on the festival bill and backstage nods.
- Ends with `RP.completeAct` (no act 6) → credits (`RP.ending`).

### Mini-games in the story

Eight: beat.Match, crowd.Read, go.Digging, after.Party, buy.Gear, promoter.Talk, mak.Tracks, sound.Check. The level
threads above still mention set.Time, playlist.Order, club.Drama, record.Hunt, crate.Digging, get.Followers,
last.Train and guest.List from the original design; those are now short scenes (choices, cards, dialogue), and the
games are kept in `src/minigames/retired/`.

### Names in use (keep them unique)

Each name belongs to one character. Level 3: Priya (rival digger), Bernard (the estate's parakeet). Level 1-2: Biscuit
(the lost cat). Level 4: Officer Delgado, Bernadette (JFK baggage services), Nugget (the K9 beagle), Ingrid Falk
(Halle Neun booker). Level 5: Margo Quist (manager), Roz Kessler (stage manager), Preston "Whit" Whitlock (promoter),
Mercè (the Barcelona mixer maker's shop). Grep `src/` before introducing a new name.

### Tone samples (keep this voice)

- "I don't own turntables. I own records. It's a whole thing."
- Lou: "I KNOW what it's called. I used to go out, kid. Every Saturday, 1993."
- Dante: "No CDs, no laptop, don't be late. I'll pay you next week."
- Ray: "The dollar bins. Where dreams go to get cheaper."

## Game analysis

Written 2026-11-03 from a read-through of every level's code, a log of every spoken line along each level's
walkthrough, and the blind-playtest reports in the Playtest log in `LATEST.md`. The goal the owner set: the whole game should make
sense, and feel and run like Maniac Mansion (1987) and Zak McKracken and the Alien Mindbenders (1988).

### What the reference games do (from memory; confidence noted)

- Verb-and-inventory play: most progress comes from using, giving and combining items, with jokes for wrong verbs.
  (High confidence.)
- Puzzle chains cross the map: an item from one place solves a problem somewhere else, often several steps later.
  Several goals are open at once, so a stuck player can work on something else. (High.)
- Zak's globe-trotting runs on plane tickets and a cash card with a limited balance, so money is a real constraint.
  (High.)
- Both have several playable characters (Maniac Mansion picks 3 of 6 kids; Zak switches between 4). (High.)
- Size and length: Maniac Mansion has roughly 50 screens and a first play of a few hours; Zak has more locations
  across several continents and a longer first play, perhaps 8 hours or more. (Low to medium confidence; check before
  quoting.)

### The game as it stands

| Level | Rooms | Required actions | Real inventory puzzles | Mini-games | Choice scenes | Goals open at once | First play (est.) |
|---|---|---|---|---|---|---|---|
| 1 Bedroom DJ | 11 | ~28 | ~10 (about 60% of the level) | 3 | 1 | 2-3 on Tuesday, then a corridor | 45-60 min |
| 2 Underground Hustler | 9 | ~22 | 7 | 4 | 1 | 2-3 early, a rail from Friday | 60-80 min |
| 3 Club DJ | 9 | ~30 | 5 | 3 | ~9 | 1, then 4 in the week, then 1 | 35-50 min |
| 4 Touring DJ | 10 | ~30 | 5 | 4 | 1 | 2-3 in the studio, then 1 | 45-60 min |
| 5 Superstar DJ | 10 | ~28 | 4 | 5 | 5 | 1-3 on Saturday | 60-75 min |

Estimates are the reviewers' judgement; blind testers took about 38 minutes on Level 1 and 55 on Level 2.

**Length is about right.** The five levels add up to roughly 4 to 5.5 hours for a first play, which is in the range of
Maniac Mansion. The game doesn't need more rooms; it needs denser, better-connected puzzles in the rooms it has.

**The feel drifts away from the references as the game goes on.** Level 1 is the closest: a real verb game with combos
(the vodka swab), in-world clues (the Synergex break room) and every result feeding the finale. From Level 2 on, more
of each level is talk, walk, mini-games and menu choices, and by Level 5 only about a quarter is inventory puzzling.

### Game-wide problems

1. **Corridors.** After an open opening, most levels run one goal at a time. The references always let you work on
   something else.
2. **Choice scenes as puzzles.** The scenes that replaced retired mini-games are menu-picking where wrong answers just
   replay a line (Level 3's promo, estate sort, Brandon and turnstile; Level 5's guest list, Axl, overrun).
3. **Money never matters.** Level 4 starts with $600 against $83 of costs; Level 5 tops your advance up to $10,000.
4. **Dead items and dead props:** Level 4's claim tag, boarding pass and wristband; Level 5's tickets; Level 3's office
   safe, cabinet and vent.
5. **Hints spoon-feed.** Level 2 states each requirement four times and the hint line names the next step.
6. **Threads that drop or appear from nowhere:**
   - Dani, "the bartender who danced" in Level 2, isn't in Level 1 (the dancing bartenders there are Mia and Rafa).
   - Level 1's stolen-USB chain pays off only in narration; the laptop's set choice changes nothing.
   - Jess's amp is never returned; the Staffright shift never resolves; the rent date and Vic's crowd size disagree.
   - Brandon steals your USB in Level 3 with no setup, and Twinkie's warning can't be acted on.
   - Level 3's platform says you have no cash right after a $200 payday.
   - Ingrid's email has no setup; nothing shows you wanting to leave for Berlin; Level 4 never mentions the grail.
   - Katja's "play something unknown" hint in Berlin has no payoff (the white label isn't in the crate).
   - Axl being in Berlin, and Kosmo on your flight, go unexplained.
   - Kosmo is absent from Level 5 until the set, so his reveal comes from nowhere.
   - The radio's "Axl who?" answer has no consequence, and the interview never shows a bad result.
   - Biscuit, the lost cat from Level 1, is never found.
   - The Level 5 pier ending is a talk-to-everyone checklist.

### What already works (keep it)

The napkin to-do list in Level 3; Gus and his snacks; the bartenders' lemon feud; the two-key camera gag; the JFK
sign-off hunt (Form 7B, Bernadette, Delgado, Nugget, the bag on Kosmo's seat); Axl's postcard turning into the "MY ALEX"
banner; Dante pinned on air and finally paying; Lou's "NYC 93" from the pipe hole to the main stage; Gerald the plant;
the dry humour throughout.

### Plan

**Phase 1: make it make sense (small fixes, every level).** Close every thread in the list above that a line, a seed
or a payoff can fix: Dani in Level 1, the USB set choice mattering, Jess's amp, Staffright, rent and crowd numbers,
Brandon seeded, Level 3's cash, Ingrid seeded, a reason to leave, the grail and white label in Level 4, the dead items,
Kosmo seen before his reveal, the radio consequence, Biscuit found, a tighter ending. Hints become less explicit.

**Phase 2: make it play like Maniac Mansion and Zak (medium changes).** Turn thin scenes into real puzzles and open the
corridors:
- Level 2: an open Tuesday-to-Thursday with two or three optional goals (Toby's bathroom, the fire escape back into
  4C, Kowalski's office hour) instead of "sleep to Friday".
- Level 3: the USB swap becomes a puzzle you can foil on Twinkie's tip; the estate becomes a puzzle with Bernard the
  parakeet and Priya's rival bid.
- Level 4: a second thread running alongside the bag hunt; money that constrains.
- Level 5: Saturday in any order (the pass, the smoothie, Axl), with a clue chain to the pass; money that constrains.

**Phase 3: check it.** A fresh blind playtest of each level, and the length per level measured again.

**Owner's decisions (2026-11-03):** money tight enough to matter but never a dead end; one hero (no character
switching); Phase 2 as listed above.

### Progress

- Phase 1 done (commit 95a57db): every thread in the list above is closed or seeded and paid off.
- Phase 2 done (2026-11-03):
  - Level 2: an open Tuesday to Thursday with three optional puzzles (Toby and Linda the kombucha, the fire escape into
    4C, Kowalski's office hour); an honest side job at Rosa's bodega.
  - Level 3: Brandon's USB swap can be foiled four ways on Twinkie's tip (the old recovery path stays as the fallback);
    the estate is a puzzle (Priya's rival bid, Hal's pencil stars, Bernard the parakeet); wrong choices cost money or
    fans; a real weekly budget with shifts and record sales to recover.
  - Level 4: Ingrid's rider (water, towel, a vegetable that is not a pickle) runs alongside the bag hunt; money is tight
    (about $150 start, class-based bag fees, ticket fines) with record sales, Kosmo, busking and Pfand to recover.
  - Level 5: Saturday in any order after a clue chain to the Sharpie; a fixed advance so the gear is a real choice that
    shows up later; Margo's advance, record sales and a paid radio read to recover.
  - New walkthroughs `act3alt` and `act5alt` cover the alternate routes; all nine walkthroughs and the full run pass.
- Phase 3 done: Levels 3 to 5 had their blind round on 2026-11-03; Levels 1 and 2 were replayed blind on 2026-11-18
  on the build with pause, save slots and the Phase 1-2 changes. Both testers finished without needing the hint
  line in Level 1. Their estimates for a human's first play: Level 1, 35 to 50 minutes; Level 2, 60 to 75 minutes.
  These are testers' estimates, not measured play times (the harness freezes the clock between commands). Findings
  and fixes are in the Playtest log in `LATEST.md`; the main structural one was a money dead zone in Level 2's open days.
