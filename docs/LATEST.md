# Latest

Current status, open work and history of re:parteé. How the game is built is in [`GUIDE.md`](GUIDE.md).

## Current state

As of 2026-12-01.

- **Live** at https://repartee-umber.vercel.app (Vercel builds `dist/` from `main`). A link-in-bio page is at /links. A removal-request page is at /takedown, with a GitHub issue form (GitHub Issues is enabled on the repo).
- **The game:** five levels, eight story mini-games, pause, a sound switch and three save slots. All five levels have been blind-playtested and fixed.
- **Music:** every record plays a synthesized loop. Style profiles (`src/data/record_styles.js`) make a loop resemble its record in style only (tempo, key, mode, swing, kit, bass type, chord instrument), never its melody, bassline, hook, vocal or samples. All 105 records have a profile. Tempo and key were measured from Apple previews (`docs/research/MEASUREMENTS.md`); most key estimates are weak, and only keys marked `keyVerified: true` are treated as known.
- **Hidden streaming patch** (tap code on the title logo): plays Apple's official 30-second previews. 101 of 105 records resolve.
- **Menus:** classic adventure-game text lists on the title, pause and extras screens (CONTINUE, NEW GAME, LOAD GAME, CHAPTER SELECT, EXTRAS, OPTIONS), driven by mouse, touch, arrow keys, Enter and Escape.
- **Security:** `vercel.json` sends a Content-Security-Policy, nosniff, a referrer policy and a permissions policy. Two independent code reviews were done and their findings fixed; `tests/csp.mjs` checks the game runs under the policy.
- **Docs:** consolidated into `README.md`, `docs/GUIDE.md`, `docs/LATEST.md` (this file), `docs/WALKTHROUGH.md` and `docs/research/`.
- **Tests:** `node tests/all.mjs` runs the build and every suite (about 11 minutes).
- **Waiting on the owner:** a verdict on how the style-profiled loops sound; real keys for any records known; a phone test of the secret previews; posting the Instagram kit.
- **Dropped:** the 8-bit/chiptune engine (the owner did not like it); the claude.ai artifacts for levels 1 and 2 (deleted); full-length streaming; a donate link (the owner cancelled it).

## Open work

- [x] **Style profiles for the rest of the catalog: done (2026-12-01).** All 105 records have a profile, built from the
      measurements and checked by `tests/styles.mjs`. They can still be retuned after the owner listens.

- [x] **Full-length streaming: dropped.** Resolving YouTube audio is not something the project will do (and scraping YouTube breaches its terms). The streaming patch stays previews-only; `stream_ids.js` and `tools/stream-ids.mjs` were deleted.

Owner checks:

- Listen to the style-profile loops (all 105 now) and say which ones miss.
- Give the real keys of any records you know; most measured keys are weak (`docs/research/MEASUREMENTS.md`).
- Confirm the secret previews play on the phone (send the text of any "STREAM:" toast).
- Post the Instagram kit (`marketing/instagram/`).

## Decisions the owner made

- Level pages and Chapter Select open only finished levels (Level 1 always open). Artifacts are exempt.
- Title theme: the v5 dark minor-key electro loop with an 8-bar breakdown (`src/core/titletheme.js`); it fades out while
  the jukebox is open and returns 2 s after it closes.
- Analytics: Vercel Web Analytics on hosted pages only (written out in `tools/build.mjs`, no npm package).
- Reused names: keep the first or most developed character; rename the others (list in `docs/GUIDE.md` (Story bible), "Names in use").
- Prices stay in dollars everywhere (including Berlin).
- Non-commercial tributes (2026-11-29): every real record gets a recreation, credited as a tribute and not the original,
  with a removal-request form. The assistant does not reproduce real compositions note for note (melodies, basslines,
  hooks), not even behind the secret tap code; style-level resemblance only (tempo, key, mode, swing, drum pattern
  family, type of bass, chord instrument, brightness, density), never the actual tune, lyrics or samples.
- Work runs through subagents (2026-11-30): the assistant coordinates, and sonnet or haiku subagents do the work, at most
  three at a time. Subagents that edit the repo at once each get their own git worktree.
- Commit footers name the model the session runs on and the session URL; PR bodies end with the Claude Code line and
  the session URL. Ask before opening PRs unless the owner asked; the owner usually says "PR, merge and deploy".

**Owner preferences.** Be honest about uncertainty; flag unverified facts and numbers; no invented sources or quotes.
Keep a timestamped context dump (the context entries below, and now this file) and update the docs when work lands.

## How work is run

**Claude Code setup (2026-12-01).** `CLAUDE.md` holds the project rules; `.claude/settings.json` wires two hooks
(`rebuild.sh` rebuilds `dist/` after any `src/` edit; `precommit.sh` blocks a `git commit` whose staged `src/`
change has a stale `dist/` or fails `tests/regress.mjs`); skills `/ship` (full test, PR, merge, deploy check) and
`/record <id>` (retune one style profile); read-only agents `playtester` and `style-auditor`.

**How fixes are run.** Split by file ownership so no two agents edit the same file (act3, act4, act5, `src/core` +
`src/game.js` + `src/style.css`, and mini-game files). Each agent builds scratch copies with `--out` (never the plain
build while others work), must keep its level's walkthrough passing, and reports back; the coordinator commits. The
owner asked to be conservative with usage: prefer few agents.

## How to test

**Tests.** `node tests/all.mjs` builds to a scratch file and runs every check below in order (smoke, full, the nine walkthroughs, saveload, regress, styles, contrast, perf, csp, browser ui/audio/stream) and prints a pass/fail table; non-zero exit on any failure. Single checks: `node tests/full.mjs [--page f]` (chapter select per level + Levels 1-5 in one save), `node tests/run.mjs walk
actN --act N --page dist/levelN.html` (also `act2alt`, `act4fail`), `node tests/run.mjs smoke`, `node tests/perf.mjs`,
`node tests/contrast.mjs [--page f]`. Sweep scripts from the audits lived in the session scratchpad and are gone with
it; recreate if needed.

Further test scripts (run from the repo root; each takes `--page <built html>`, default `dist/index.html`):

- `tests/styles.mjs`: style-profile checks. Each styled record's loop is audible, not clipping, at the catalog bpm and silent after stop; records without a profile generate exactly the same pattern with profiles disabled.
- `tests/sweep.mjs`: game-logic sweep. Replays each act's main walkthrough in fast mode and probes every visible hotspot and actor with every verb (plus use/give with every inventory item) after every step; reports exceptions, stuck busy states, impossible states, generic-fallback lines and dead inventory.
- `tests/browser.mjs`: browser QA. Layout across viewports, overlays, rotation, audio lifecycle, mini-game fit, long-run stability and the streaming patch.
- `tests/saveload.mjs`: save slots, pause and the sound switch. Save and load, the title LOAD GAME item, pause in a room and in beat.Match, a 2.5 s pause check on every mini-game, and the shared mute state.

## History

Newest first: the dated states, then the older context entries, the finished TODO items and the playtest log.

### State on 2026-11-30
**Instagram kit and links page (2026-11-19).** The kit is in `marketing/instagram/`: three 1080x1920 story slides, a
1080x1350 feed post, and `POSTING.md` with captions, link-sticker text and bio lines. `node marketing/instagram/make.mjs`
renders it. The owner's Instagram handle is not known and is not on the images. A link-in-bio page is live at
https://repartee-umber.vercel.app/links (source `src/site/links.html`). `tools/build.mjs` copies everything in `src/site/`
into `dist/` and fills `{{FONTS}}`, `{{DESC}}`, `{{SITE}}` and `{{ANALYTICS}}` in HTML files. `src/site/og.png` is the
link-preview image; the hosted game pages carry Open Graph tags.
**Title screen cleanup (2026-11-29, PR #23, live).** Built from the owner's phone screenshot: the animated background is
dimmed and desaturated under a dark scrim, menu buttons are solid and 34px tall, "REPLAY A LEVEL" moved into the CHAPTER
SELECT panel, and the "Five levels. Eight mini-games." line is gone. The secret tap code on the logo (3 on "re:", 2 on
"parteé", 3 on "re:") is unchanged and still toggles official Apple previews.
**Tribute and takedown (2026-11-29).** The owner says the project is non-commercial and wants every real record to have a
recreation, credited as a tribute and not the original. `src/site/takedown.html` (served as /takedown once deployed)
links to the GitHub issue form `.github/ISSUE_TEMPLATE/takedown.yml`. That form needs GitHub Issues enabled on the
repository, which only the owner can check. No personal email address is published anywhere.
**Chiptune engine dropped (2026-11-29).** A 4-voice chiptune engine with three demo pieces was built and dropped the same
day because the owner did not like the sound. Nothing reached main. Do not rebuild it.
**Style profiles (2026-11-29 to 12-01).** Style profiles drive the existing synth loop engine
(`src/core/audio.js`, `audio.recordLoop`) so each record's loop resembles the record. Data lives in
`src/data/record_styles.js`. The first batch is six records: Mood II Swing "Closer", Hardrive "Deep Inside", Phuture
"Acid Tracks", Donna Summer "I Feel Love", Inner City "Good Life", CeCe Peniston "Finally". This is the default
behaviour, not behind the secret code. The rest of the catalog waits for the owner's verdict on the six. A separate task
measures tempo and key for the whole catalog from Apple's 30-second previews into `docs/research/record_measurements.json`.
**Waiting on the owner.** Listen to the six loops and give a verdict. Confirm the secret previews play on the phone (send
the text of any "STREAM:" toast). Check that GitHub Issues is enabled. Post the Instagram kit.

### State on 2026-11-18
**Since 2026-11-11.** Title screen: three centred lines under the logo ("A PIXELART DJ ADVENTURE GAME by Carlos
Franzetti" / the pitch on two lines), owner's wording (PR #20, live). Streaming: release matching (an album/EP entry
plays a track whose release name matches), B-side retry, accent stripping, squashed artist compare, and
`src/data/stream_alias.js` (seven aliases; track-to-release pairings are from memory, flagged for the owner);
`tools/stream-check.mjs` runs the real resolver in Node against the live API (curl for JSONP, 7 s spacing):
101 of 105 resolve; Tears, UR Riot EP, Wheels of Steel and Waveform Transmission Vol. 1 are not in the store.
Pause: `host.now()` / `host.clear()` added to the mini-game host; all gameplay timers in mini-games and the JFK
belt / bedroom spark moved to pausable clocks; `tests/saveload.mjs` pauses every mini-game for 2.5 s (71 checks).
Old leftovers closed: Katja's white-label payoff exists; Kosmo's line uses `A3.djName`. Blind playtests of
Levels 1 and 2 on this build were run and fixed the same day (see `docs/LATEST.md` (History, Playtest log)): Level 1 got Dante's set
line (a sliced string printed "@"), "Call Dante" in the phone menu (`RP.phoneExtras` hook) and text fixes; Level 2
got daily Rosa runs, "Sleep till tomorrow morning", real-day text, honest fire-escape credit, rent deducted at the
end, decks at $180 everywhere, and clearer after.Party / buy.Gear. Phase 3 of `docs/GUIDE.md` (Game analysis) is done.
`tools/walkthrough-pdf.mjs` rebuilds `docs/WALKTHROUGH.pdf` (pandoc + Chromium + pdfunite); `tools/screens.mjs`
refreshes `docs/screenshots/`. A subagent hit the account's 5-hour usage limit once; resume it with SendMessage
after the reset and stop it (TaskStop) if it keeps re-sending its report. The owner has NOT yet confirmed
that previews play on their device; ask for the text of any "STREAM:" toast. The Level 1/2 claude.ai artifacts are
deleted; the scratchpad is cleared between sessions, so keep tools in `tools/` and `tests/`.

### State on 2026-11-11
**Streaming patch rework (owner: "the actual tracks aren't working").** Diagnosed from the sandbox, which can now reach
Apple: the Search API sends `access-control-allow-origin: *` for an https origin but NOT for a `null` origin (an
offline `dist/index.html`), so fetch died there with a silent fallback; headless Chromium has no AAC decoder, so the
preview itself cannot be heard in the sandbox (real browsers decode it; previews are `.m4a` AAC served as
`audio/x-m4p`). `src/core/stream.js` now: JSONP script-tag search first (no CORS needed; gives up at onload if the
reply never calls back), fetch as fallback; the `<audio>` plays directly (no createMediaElementSource: a tainted or
interrupted context gave silence with no error), mute via `onMuteChange`, fades by JS ramp; a silent WAV is played
inside the click so iOS allows the later play(); every fallback toasts its reason ("STREAM: ... Playing the loop.")
and `RP.stream.log` keeps the last 40 steps. Verified end to end with the real search and an MP3 substituted for
the AAC; `tests/browser.mjs --only stream` mocks both forms. Rate limit: the iTunes API answered 403 once during a
burst; keep calls spaced. The owner should play a jukebox record in a real browser and read any STREAM toast.

### State on 2026-11-09
**Shipped on the work branch (2026-11-09, owner asked for pause, sound toggle, save/load and a QA pass).** Pause
(`RP.pause`, `setPaused` in engine.js: PAUSE button in the sentence bar and in every mini-game header, Pause key,
Shift+P, auto-pause on hidden tab; freezes the loop, `RP.gnow` clock, `ptimeout` speech/wait/toast timers, the
mini-game host's rAF/timers, suspends the AudioContext, pauses streamed `<audio>`). One mute state (`RP.setMute`,
SND, M key, SOUND on the title and the pause overlay). Three manual save slots at `SAVE_KEY + ".slotN"`
(`RP.saveSlot/loadSlot/slotUI`), picker from the phone menu, pause overlay and a LOAD button on the title (now the LOAD GAME item); autosave
and CONTINUE unchanged. Audio fixes: no resume while paused/hidden, suspend on hidden tab, ambience skips while
suspended, long stall jumps to present, fade-stop cancels fade-in, stopAll stops loops, sfx ignored while paused.
All mini-games route through the sfx bus (mute reaches them mid-game) and fit 844x390 with 32px touch targets.
New tests: `tests/browser.mjs` (five viewports, layout/audio/stream), `tests/sweep.mjs` (every verb on every
hotspot/item after every walkthrough step; 68,780 probes, 0 defects), `tests/saveload.mjs` (slots, title load,
pause in a room and in beat.Match, shared mute). Known limits: raw setTimeout/performance.now inside mini-games
and room scripts keep running during pause (only host helpers and RP.wait freeze); iOS "interrupted" handling and
real-device audio unverified from the sandbox.

### State on 2026-10-26
**Project.** re:parteé, a pixel-art point-and-click DJ adventure in five levels. Plain JavaScript on `window.RP`, HTML
canvas and Web Audio (all sound synthesized, no audio files, no npm dependencies). `node tools/build.mjs` bundles `src/`
into single-file pages: `dist/index.html` (full game), `dist/level1..5.html`, `dist/artifact.html`. Vercel serves
`dist/` at https://repartee-umber.vercel.app; a merge to `main` deploys production (once it didn't, and the deploy had to
be triggered by hand from the Vercel project; check after every merge).

**Branches.** Work happens on `claude/repartee-dj-game-dev-8sfca1`. `main` is at PR #8 (jukebox fade + Vercel Web
Analytics), which is live. The work branch is ahead of `main` with everything below and is NOT merged or deployed.
After a PR merges, restart the branch from `origin/main`. The remote copy of the branch could not be deleted from here
(the git proxy cut the delete); the owner can delete it on GitHub.

**On the work branch, not yet on main**
- The Level 1 and Level 2 claude.ai artifacts were DELETED on 2026-11-09 at the owner's request ("useless"); the
  full-game artifact (`FULL_GAME_URL` in `tools/build.mjs`, `dist/artifact.html`) still exists. `LEVEL_ARTIFACTS` is
  now empty, so artifact builds link every level page to the Vercel site.
- the TODO list below: a "Later" item for a desktop app (Electron or Tauri wrapper).
- `tools/blindplay.mjs serve ... --unlock`: marks every level finished so Levels 2-5 pages open for playtests.
- Levels 3-5 story/continuity fixes and renames, and the room-sweep and mini-game-sweep fixes (see
  `docs/LATEST.md` (History, Playtest log), "Levels 3-5 ... fixed on 2026-10-26"). Every walkthrough, the full Level 1-5 run in one save
  and the contrast check passed on a scratch build after these.

**Mini-games trimmed (2026-10-26, owner's call).** The story keeps eight: beat.Match, crowd.Read, go.Digging,
after.Party, buy.Gear, promoter.Talk, mak.Tracks, sound.Check. The other eight (guest.List, set.Time, playlist.Order,
club.Drama, get.Followers, last.Train, crate.Digging, record.Hunt) were replaced by short scenes and moved to
`src/minigames/retired/`, which the build skips (code kept, out of the game and the arcade). Level 3's club nights use
crowd.Read instead of set.Time. Build went from about 3.0 MB to 2.6 MB.

**Whole-game analysis (2026-11-03).** `docs/GUIDE.md` (Game analysis) compares the game with Maniac Mansion and Zak
McKracken: length is about right (roughly 4 to 5.5 hours), but later levels drift into corridors, menu choices and
mini-games. Phase 1 (story sense, all levels) is done. Owner's decisions: money tight but never a dead end; one hero;
Phase 2 (the plan's list) is done too: see `docs/GUIDE.md` (Game analysis), Progress. Walkthroughs now include `act3alt` and
`act5alt`. Phase 3 = fresh blind playtests and length check (not started).

**Streaming patch (2026-11-03, owner's call).** `src/core/stream.js`. Unlock on the title logo: 3 taps on "re:", 2 on
"parteé", 3 on "re:" (the screen flashes; a toggle then sits under HOW TO PLAY). With it on, the jukebox and story
record plays fetch a 30-second official preview from Apple's public iTunes Search API in the browser (no server, no
key; the owner rejected depending on the discogs-stream Supabase functions, and the game, a static site, cannot
resolve YouTube audio itself). The matcher prefers originals over remixes; failures fall back to the loop; mini-games
always get synth loops. itunes.apple.com is also blocked
from the sandbox, so the live call is unverified here; the owner should play a jukebox record in a browser.
Tagline is now "One questionable decision at a time."

**Open work (next).** All Level 3-5 findings from the blind takes, the story audit and the sweeps are fixed on the
work branch (see `docs/LATEST.md` (History, Playtest log)); two small items remain open there. Every walkthrough, the full Level 1-5 run,
smoke, perf (0 of 49 rooms over budget) and contrast pass on the rebuilt `dist/`. Next: open a PR, merge, deploy and
check the Vercel production deploy actually starts; optionally re-run a blind take on Levels 3-5 to confirm.

### Context entry 2026-10-26
See `docs/LATEST.md` for the current full state. Since the entry below: PR #7 (title theme) and PR #8 (jukebox fade,
Vercel Web Analytics) are merged and live; Level 1 and 2 claude.ai artifacts were published; Levels 3-5 got blind
playtests, a story audit and room and mini-game sweeps, and the audit and sweep findings were fixed on the work branch
(not merged). The Level 3-5 blind-take findings are open in `docs/LATEST.md` (History, Playtest log).

### Context entry 2026-10-20 17:44 UTC
**Project:** re:parteé, a pixel-art DJ adventure. Plain JavaScript on `window.RP`, HTML canvas and Web Audio (all sound is
synthesized, no audio files, no npm dependencies). `node tools/build.mjs` bundles `src/` into single-file pages in
`dist/` (`index.html` plus `level1..5.html`). Vercel serves `dist/` as a static site (`vercel.json`, `framework: null`) at
https://repartee-umber.vercel.app; every merge to `main` deploys to production.

**State of main:** PR #6 is merged and live. It contains the Level 1 and 2 playtest fixes, readable disabled controls, the
pixel arrow cursor, and the new title menu (split CONTINUE | NEW GAME, Chapter Select and level pages locked until the
level is finished, Jukebox of all 105 records, mini-game tiles with a PLAY card).

**Work branch:** `claude/repartee-dj-game-dev-8sfca1`. It was restarted from `main` after the merge. New since then:
the title theme (`src/core/titletheme.js`, wired in `src/game.js`; `audio.buses()` added to `src/core/audio.js`).

**Title theme (v5):** a 24-bar loop at 124 BPM in E minor, in the dark Detroit-electro vein the owner asked for ("like
Drexciya"). Bars 1 to 16 are the groove: a loud, deep, rolling bass with one darker offbeat note (a flat second above the
root), a broken electro kick, quiet low bleeps, sparse minor 9th/7th chords (one short stab a bar, a two-bar pad), random
low-mid plucks into a dark dotted-eighth echo, and percussion that alternates bar to bar (rim and shaker on even bars,
low toms on odd bars, a tom fill every fourth bar). Bars 17 to 24 are the breakdown: bass, bleeps, plucks, stabs, pad and
the extra percussion drop out, leaving kick, clap and hats plus two dark organ chords (Em, then F, a flat second up: the
"Halloween" step); a clap fill leads back into the loop. The owner's word was "oile"; I read it as "vibe" and used an
organ sound, so check that guess. The sung "Re Party" voice from v1 was removed at the owner's request. It starts on the
first click or key on the title, steps aside for jukebox previews and mini-games, and stops when a game starts. Checked
by recording it in headless Chromium (spectrogram shows the breakdown); the owner has not yet heard v5.

**Open items**
- Listen to the title theme and tune it (voice level, echo, pad, bleep density).
- Vercel Analytics: added to the hosted pages (`dist/*.html`) via `tools/build.mjs` (the same thing `@vercel/analytics` `inject()` does,
  without the npm package). It loads only over http(s), so offline copies and the claude.ai artifact build send nothing. Web Analytics must
  be enabled in the Vercel project (the owner was doing that). Counts only appear for visits to the live site.
- the TODO list below: blind playthroughs of Levels 3 to 5, then an agent swarm to fix what they find. Not started.
- The full-game claude.ai artifact (https://claude.ai/artifact/8tvKcJw3WLVhBsno8Snk6N) is older than main.
- Level 2 money finding 2-19 (subway fare and ATM fee give no warning) is still open in `docs/LATEST.md` (History, Playtest log).

**How to check work:** `node tools/build.mjs`, `node tests/full.mjs`, `node tests/run.mjs smoke`, `node tests/perf.mjs`,
`node tests/contrast.mjs`, and `node tests/run.mjs walk actN --act N --page dist/levelN.html` for each level page.

### Finished TODO items

- [x] **Blind playthroughs of Levels 3, 4 and 5.** Done 2026-10-26 (plus a story audit and room and mini-game sweeps). Run a fresh blind agent on each level page, like the Level 1 and 2 runs
      (`node tools/blindplay.mjs serve --level N --port 710N --out runs/levelN`; the agent plays through the
      `node tools/blindplay.mjs --port 710N ...` commands, with sound). Log every bug, confusing clue, unfair puzzle and
      text problem in [`docs/LATEST.md`](#playtest-log), with the level, place and run.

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
      analysis is complete. See `docs/LATEST.md` (History, Playtest log).

- [x] **Instagram kit, link-in-bio page and title cleanup (2026-11-19 to 2026-11-29).** Kit in `marketing/instagram/`;
      `/links` is live; the title screen cleanup is live as PR #23.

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

### Superseded TODO item

The owner-checks item as it stood in the old TODO list, replaced by the current list under Open work:

- [ ] **Owner checks.** Listen to the six style-profile loops and give a verdict; confirm the secret previews play on the
      phone (send the text of any "STREAM:" toast); check that GitHub Issues is enabled for the takedown form; post the
      Instagram kit.

### Playtest log

Findings from blind playtests (fresh agents playing a level page with no knowledge of the solutions, through
`tools/blindplay.mjs`) and from code-reading audits and automated sweeps. Levels 1 and 2: two video takes each plus one
audio take. Levels 3 to 5: one blind take each (`--unlock`, recorded on the build from before the Level 3-5 fixes, so
some of their findings were already fixed when they reported), a story/continuity audit, a room-by-room verb sweep and a
mini-game sweep. "Run" names where a finding came from.

#### Open

| # | Where | Finding | Kind | Run |
|---|---|---|---|---|
| 2-19 | Money | Every subway trip costs 3 dollars and the ATM fee is 10, with no warning before a wasted trip. | design | L2 audio take |

**Level 1 blind take on the 2026-11-18 build (after the pause, save-slot and Phase 1-2 changes)**

The tester finished the level in about 330 commands over two sessions; their estimate for a human's first play is
35 to 50 minutes. Pause (in a room and inside beat.Match), the sound switch, saving to a slot and loading it back all
behaved. No hint line was needed. Fixed the same day:
- Dante's line about the second hour printed as a lone "@" (a string was sliced where an array was meant), so the USB
  set choice looked consequence-free. Now Dante comments on the style that was loaded.
- Calling Dante: Use phone in the bedroom leaves "Use phone with...", and the MENU had no call. The MENU's phone menu
  now offers "Call Dante" once the texts are read (`RP.phoneExtras`, a hook any level can use).
- The recycling bags' hotspot covered most of the chained bike, so Look at the bike described the bags.
- Text: the extinguisher line mentioned the popcorn before the kid had it; Sal's "for a Wednesday" on a Tuesday; the
  slice menu's wrong pie maths; Old Hank repeating two of Lou's lines word for word.
- The harness numbered choices that the game already numbers ("1. 1. ...").
Checked and not bugs: Use CDJs runs the same deck test as Push (real clicks; the silent step was a harness timing
miss); the can run is capped at six bags, about nine dollars in all; the package can be peeked at (Open it).
Left open, minor: crowd.Read's "ran ahead of the build" feedback doesn't say which picks; Marcus's "+3 on the list"
text and the unpaid temp shift have no payoff inside Level 1; the beat nudge feels slow.

**Level 2 blind take on the 2026-11-18 build**

The tester finished the level (about 640 harness commands over two sessions; their estimate for a human's first play
is 60 to 75 minutes). Pause (in a room and in sound.Check), the sound switch and save/load to slots all behaved.
Fixed the same day:
- Money dead zone in the open days: Rosa's crate runs were counted per chapter, so "once a day" never came back and
  the only income was sleeping to Friday. Runs now reset each in-game day, the couch offers "Sleep till tomorrow
  morning", and the hints tell a player who is short what pays (Rosa again tomorrow, Friday's door money).
- Day and clock: the couch and day-check lines said "Tuesday" whatever the HUD said, and one beat wound the clock
  back. They now read the real day and the clock never goes backwards.
- The level summary credited the fire escape to a player who got in with Kowalski's key; the putty knife and the
  window acknowledge the wasted four dollars on the key route.
- Text and state: a Kowalski line spoken under the kid's name; the pierogi request said twice; Rhonda ignoring the
  Con Ed bill in hand; Eddie still offering the pair you own; Marcus's rent line after paying Kowalski; the "Pierogi
  sounds great" option before Dani's text was shown; rent narrated at the end but not deducted.
- Eddie's "Got any records?" spent $3 without asking; it now asks.
- after.Party: the goal (30 guests, a place, a sound system, 120 minutes) is stated up front; a choice that takes
  longer than the time left is disabled; Twinkie's lines before and after now match what the mini-game has you do.
- buy.Gear: "NEED $5 MORE" compared the tag with your cash, not your offer (now "OVER BY $5: HAGGLE"); Eddie's quoted
  $180 and the mini-game's floor now agree; the result card lists what cost points.
- The phone menu toasted "Saved." before a slot was picked; now one message follows the pick.
Checked and not bugs: doubled speaker labels ("ROSA: ROSA:") are the harness naming an off-screen voice that already
carries its name; the taxi's "No thanks" does not book him (the first option has focus, so Enter does); promoter.Talk's
record count reads the real crate; Kowalski's office hour cannot be missed (it is not time-gated).

**Levels 3-5, formerly open after the blind-take fixes (closed 2026-11-18)**
- 4-8 (part): Katja's hint to play something unknown in Berlin. Closed: the white label "NYC 93" is in the Halle Neun
  crowd.Read crate, and playing it gives Katja's "The unknown one" lines and a follower bonus (`a4_whitePlayed`).
- 3-11 (part): "It's Dj lowpass." Found: Kosmo's Thursday line in `src/acts/act3/35_nights.js` printed the DJ name
  exactly as typed. It now goes through `A3.djName`, like every other line that says the name.

**Round 2 blind takes of Levels 3-5 (2026-11-03, on the reworked build after PR #11)**

All fixed on 2026-11-03 (see the commit "Round-2 playtest fixes"), plus an audio start-up fix for an occasional
sound glitch on the web.

All three testers finished (about 190, 150 and 190 commands) and were never stuck for long. Best-liked: Bernard's
chips bribe and the Sylvester keys (Level 3), the JFK bag chain, Ingrid's negotiation and Sven's quiz (Level 4), the
sound.Check troubleshooting, the Taula inspection and the set building (Level 5). Money never ran short in any level.

Level 3
- 3-R1 Brandon's USB swap can't be prevented: Twinkie's tips come outside the club, the hug fires on entering, and the
  smiley sticker is in the booth. The text after the hug contradicts what happened.
- 3-R2 The finale's opener/closer picks change nothing; the narration plays records you didn't pick; the grail is
  never offered.
- 3-R3 The posting-week choice jumps to Wednesday 11:30 PM without warning; the Sunday fair is then open on Wednesday.
- 3-R4 The forced $200 bar tab is unexplained; the ways to earn more are only mentioned in narration.
- 3-R5 Slips: "Rico was right" (Marcus said it); the orange never reaches the inventory; "Gus will love them" repeats;
  "at the booth" said in the booth; "booth in daylight" at 11:30 PM; the PTA coffee choice is auto-picked; the level
  complete card flashes and a second end card follows; Marcus's "plus three" does nothing.

Level 4
- 4-R1 The $75 overweight fee comes without warning; JFK water is wasted when the Späti sells it; the rider reads
  "missing" before shops are known; the Club-Mate is dead once Sven has let you in.
- 4-R2 "Hot towel" vs "dish towel"; sitting in 23A skips to Berlin without warning; Ingrid's 2 a.m. vs Marcus's 3 AM.
- 4-R3 Money is generous: record sales are never needed.

Level 5
- 5-R1 The money choice is hollow: with Margo's advance you can afford everything.
- 5-R2 The CDJ pair is bought without a SURE? confirm; "Ray's white label" (it's Lou's); the PA still says the
  misspelled name after the pass is fixed; Margo says the fee cleared but the wallet doesn't change.
- 5-R3 Axl's options don't signal the intended approach; the end trigger (use the sunrise) isn't signposted; the
  Spirit Water ad read has no consequence; unexplained time jumps (Roz: 1:30 to 3:40 PM).

Shared (engine and mini-games)
- S-R1 Dialogue menus renumber after an option is used, causing wrong picks; "Never mind" in shop menus loops.
- S-R2 crowd.Read: round 5 has no finish button for mouse players (only Enter); NEXT ROUND appears late; peaking
  early isn't punished; playing the white label says it "flopped" while the floor is full.
- S-R3 mak.Tracks: "make the drop hit" is unclear, bar clicks cycle sections, Lou's mood never matters.
- S-R4 go.Digging: a sale needs an extra BUY click; LISTEN doesn't show the role it promises. buy.Gear: CASH differs
  from the wallet; Eddie accepts the first low offer. beat.Match: the keyboard nudge is slow. sound.Check: the dead
  channel's fader has no visual, and the festival's Taula has no faders.

#### Intended, not changed

| # | Where | Finding | Why it stays |
|---|---|---|---|
| 1-5 | Hallway / USB | The lost-cat "Biscuit" poster and the cat-photo USB don't pay off inside Level 1. | Both pay off in Level 2: Jess and the USB, and Biscuit in Vic's pitch notes. |
| 1-8 | Phone | Marcus's guest-list text doesn't pay off in Level 1. | It sets up Marcus's party door in Level 2. |
| 1-18 | Phone | Staffright's "collared shirt" text and Mom's "Did you eat" text are never used. | Flavour. |
| 1-19 | Phone | "Subway map" only appears in the phone menu once you've left home. | The map has nowhere to go before then. |
| 2-5 | Loft | Moxie promises 60 dollars and hands over 40. | The text jokes about it ("I'm not above a rounding error"). |
| 2-6 | buy.Gear | In Level 2 the AT-LP120 is always clean, so haggling is the only decision for it. | The hunt is the other two listings: one has honest wear, one is the wobble lemon. |
| 2-13 | after.Party | Twinkie's referrals change between attempts. | Randomized on purpose. |

#### Fixed

**Level 1**
- 1-1: the bedroom door and the phone name the actual blocker at each stage (dead phone, untested decks, channel 2, Lou on the pipe).
- 1-2: Look texts nudge toward "Pick up" (under the bed, the mattress, the cans, the curb bags).
- 1-3: the phone battery refills overnight.
- 1-4: the busker's request pays off with a real tip.
- 1-6: Smitty has his own tip instead of repeating Ali's.
- 1-7: rent is settled at the end of Level 2.
- 1-9: Dante's vinyl-hour text (four records, a closer, Ray at Deep Cuts) arrives right after the booking.
- 1-10, 1-17: the Synergex strobe hints that it needs smoke; Brenda's head count gets a nod in the closet.
- go.Digging:
  - 1-11, 1-13: the WANT line defines a closer, and a ROLE row fills in once you LISTEN. Paying for a record that doesn't fit asks first. Ray's three hints agree.
  - 1-14: Ray's fallback copies are labelled as clean copies at guide price.
  - 1-15: the budget says "BUDGET $10 of your $21.90 (rest is fare home)".
- crowd.Read:
  - 1-12: round hints use the tag words, and the forced last pick is labelled "LAST ONE IN THE CRATE".
  - 1-16: "Missing" reads "a touch fast" against the 108-124 window.

**Level 2**
- 2-1, 2-9: once the plasma and the shower are done, the kid says the day's done and Marcus texts "crash on the couch". The landlord notice and Nurse Bev no longer read as puzzles. A closing beat pays the rent and returns the 4C key.
- 2-7: the LifeDrop calendar follows the weekday.
- 2-8: Dani's replies land in Messages straight away.
- 2-18: the ID comes out of the wallet on screen.
- 2-17: Eddie's 215 tag and 180 deal agree with the buy.Gear listing ("ASKING · PAIR $215").
- 2-16: buy.Gear's lemon line says whether you steered clear or bought it.
- sound.Check:
  - 2-2: Skye says the channel strip is dead, not just crackly.
  - 2-10: a WHAT YOU HEAR box describes every fault in words. The meters and feedback work with the game's sound off.
- after.Party:
  - 2-3, 2-11, 2-12: options show quality, capacity and mismatches before you pick. A replaced sound says so and can be borrowed back.
  - 2-4: the guest target and the FINE cap are on screen, and the breakdown gives a tip per category.
  - 2-14: every event choice shows its cost.
  - 2-15: the loft is three floors everywhere.

**Levels 3-5 (story audit, room sweep and mini-game sweep, fixed on 2026-10-26)**
- Story: Level 3's first night is a routine Thursday of a six-month residency (Basement Tapes is how Odessa found you);
  Level 3 ends with Ingrid Falk's first email and Level 4 opens with her follow-up; the flight is a real daytime trip;
  you wake in Room 12; Berlin's FEX goes to Hauptbahnhof; Pfand is 8 cents; the Halcyon is a Thursday residency; the
  MK7s are bought once (Level 4); poster "second-biggest letters"; Mercè everywhere; Lou is sixty-some; Gerald grew all
  summer; Jess quotes your real followers; the bar tab is a fixed 200 dollars; the record fair waves you in.
- Off-screen speakers (Odessa, Brandon, Marcus, Kosmo, Priya, Axl) show their names.
- Renames so each name is one person: Bernadette (JFK baggage), Nugget (K9 beagle), Margo Quist (manager), Roz Kessler
  (stage manager), Preston "Whit" Whitlock.
- Rooms: your misspelled name reads naturally in Levels 4 and 5 (no "DJ DJ"/"DJY"); Sven's quiz can be left and resumed;
  the caterer, stage techs and the platform sleeper answer; the main-stage LED wall no longer errors.
- Mini-games: set.Time's Level 5 overrun is a real 36-minute slot and every fail names its reason; guest.List is fair
  ("we're full" is a correct answer, VIP spots shown) and the Level 5 gate shows Harbor Lights; crate.Digging tells
  Level 3's story and asks before ending with records left; the Core 47s are never the broken pair; crowd.Read goal
  rounding; phone layout in mak.Tracks, get.Followers, buy.Gear and set.Time; playlist.Order's LOCK IT IN is on screen.

**Levels 3-5 blind takes (fixed on 2026-10-26)**
- Level 3 (3-1 to 3-11): BUY/SURE? confirms; the clock only moves forward and matches the story; the last train's
  intro, start time, stations (Delancey St to Halsey St) and line come from the scene; Odessa's stale lines, the snack,
  the USB and the white label set-up; the opener names Odessa as promoter; record.Hunt needs two clues; get.Followers
  events don't repeat and the goal is reachable (+450); assorted slips.
- Level 4 (4-1 to 4-11): the cover photo works with Use phone on the hole (engine) and from the hole itself; last.Train
  has its own Berlin intro; an oversold business cabin explains seat 23A; Ingrid's and Lou's lines show the right
  speaker; promoter.Talk calls Ingrid "she"; the release keeps the mak.Tracks title; Ben Klock at 128; the follower goal
  is +800; studio labels don't overlap and hover text stays clear of the cash.
- Level 5 (5-1 to 5-10): the stage-left stairs exit works; clocks, cue lights and room text follow the real time; the
  guest list's verdicts, press and VIP lines are consistent; club.Drama uses the 11:45 slot and Harbor Lights; Ray's
  white label and a closer are in the crates; sound.Check's FOH is Mo; the Taula test shows the cut band and has knobs,
  not faders; the wallet label tracks your cash; Eddie's water is an item; text slips.
- Engine: the wallet and header always agree; speaker labels never double; Use phone on a target runs the target first.
- Harness, not game: doubled tags ("PA: PA:") and run-together ones ("AIRRAY") came from `tools/blindplay.mjs`.
- Room speed re-measured on an idle machine: 49 rooms, 0 over 8 ms per frame.

**Found while fixing**
- Level 3: Eddie's CDJ-900 pair was out of reach of the budget the act gives you, and the game handed you the 900s whatever you bought. The 900s are now a scripted listing (tag 280, floor 190), and the story follows the decks you actually buy.

**Earlier rounds**
- Dialogue and phone-menu choices clipped their top rows; `@speaker` tags printed into dialogue; the evacuation plan was unclickable; flattened "Acid Tracks" still said WARPED.
- Room fades dissolved through a dot pattern; disabled buttons faded to unreadable.
- Level pages lost the names of items carried over from Act 1; Dani unlocked Saturday's loft on Tuesday.
- The H shortcut swallowed the letter H in the DJ-name box; assorted clock, slice and count text slips.

#### Harness notes (not game bugs)

- `click` picks the first of two buttons with the same text (sound.Check's per-deck PHONO / CH3); use `clickxy`.
- A dollar sign inside a double-quoted shell argument gets expanded by the shell, so testers are told not to type it.
