# TODO

## Next

- [x] **Blind playthroughs of Levels 3, 4 and 5.** Done 2026-10-26 (plus a story audit and room and mini-game sweeps). Run a fresh blind agent on each level page, like the Level 1 and 2 runs
      (`node tools/blindplay.mjs serve --level N --port 710N --out runs/levelN`; the agent plays through the
      `node tools/blindplay.mjs --port 710N ...` commands, with sound). Log every bug, confusing clue, unfair puzzle and
      text problem in [`docs/PLAYTEST_LOG.md`](docs/PLAYTEST_LOG.md), with the level, place and run.
- [x] **Then send a swarm of agents to fix everything in the log.** Done 2026-10-26 on the work branch (not merged yet);
      two small items remain open in the log. Split the open findings by area (one agent per level
      or mini-game, so no two edit the same file), have each run its level's walkthrough
      (`node tests/run.mjs walk actN --act N --page <scratch build>`), then integrate, run `node tests/full.mjs`,
      `node tests/perf.mjs` and `node tests/contrast.mjs`, and ship one pull request.

- [x] **Pause, sound switch, save slots, phone fit (2026-11-09).** PAUSE button (Pause key, Shift+P, auto on hidden
      tab) freezes loop, clock, speech, mini-games and the AudioContext; one mute state behind SND, M, the title and the
      pause overlay; three manual save slots with a picker (menu, pause overlay, LOAD on the title) next to the
      autosave. Browser QA (`tests/browser.mjs`), logic sweep (`tests/sweep.mjs`, 68,780 probes, 0 defects) and
      save/pause tests (`tests/saveload.mjs`) added; all mini-games fit phone landscape with 32px touch targets and
      follow the mute switch mid-game.

- [x] **Streaming catalog coverage, pause in mini-games, old leftovers (2026-11-18).** The matcher accepts a track
      from the matching release, tries the B side, strips accents and has a hand-kept alias file
      (`src/data/stream_alias.js`): 101 of 105 records resolve on the live store (`node tools/stream-check.mjs`; the
      other four are not in the store). Every mini-game timer and the room scripts that read the wall clock now stop
      on pause (`host.now()`, `host.clear()`, `RP.ptimeout`, `RP.gnow()`), with a 2.5 s pause check per mini-game in
      `tests/saveload.mjs`. Both old Levels 3-5 playtest leftovers are closed.

- [x] **Blind playtests of Levels 1 and 2 on the current build, and their fixes (2026-11-18).** Phase 3 of the game
      analysis is complete. See `docs/PLAYTEST_LOG.md`.

- [x] **Instagram kit, link-in-bio page and title cleanup (2026-11-19 to 2026-11-29).** Kit in `marketing/instagram/`;
      `/links` is live; the title screen cleanup is live as PR #23.
- [ ] **Style profiles for the rest of the catalog.** Waits on the owner's verdict on the first six records (see
      `memory.md`, 2026-11-30).
- [ ] **Owner checks.** Listen to the six style-profile loops and give a verdict; confirm the secret previews play on the
      phone (send the text of any "STREAM:" toast); check that GitHub Issues is enabled for the takedown form; post the
      Instagram kit.

## Later

- [x] **Secret streaming patch.** Built 2026-11-03 (`src/core/stream.js`): tapping the title logo (3 on "re:", 2 on
      "parteé", 3 on "re:") flashes the screen and turns it on (a toggle then appears under HOW TO PLAY). The jukebox
      and the story's record plays then play the actual record: official 30-second previews from Apple's public
      iTunes Search API, straight from the browser (no server, no key, licensed), audio only, looping until stopped;
      anything that fails falls back to the built-in loop. Mini-games always keep the synthesized loops, so beat.Match
      is untouched. The owner chose previews over YouTube audio (which needs a server to resolve). Reworked 2026-11-11
      after "the actual tracks aren't working": the search now runs as a script tag (JSONP) first, which needs no CORS
      (Apple sends none for a `null` origin, i.e. an offline `dist/index.html`), the preview plays as a plain `<audio>`
      element instead of through the AudioContext (CORS-tainted or interrupted contexts gave silence with no error),
      the element is unlocked inside the click for iPhones, and every fallback toasts its reason (`RP.stream.log` in
      the console keeps the last 40 steps).
- [ ] **Full-length streaming (later).** `src/data/stream_ids.js` holds a YouTube video id per record (empty until
      `node tools/stream-ids.mjs` is run from a machine that reaches youtube.com; hand-fix bad matches). On top of it,
      add either an embedded player (video present, terms to check) or a serverless function on the game's own Vercel
      project that resolves a video id to audio (the stream repo's yt-dlp-audio, moved in-house). Not started.
