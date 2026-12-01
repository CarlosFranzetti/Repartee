# re:parteé

**A pixel-art DJ adventure game.** From broke-ass bedroom DJ to festival headliner. One questionable decision at a time.

By Carlos Franzetti. Source: [github.com/CarlosFranzetti/Repartee](https://github.com/CarlosFranzetti/Repartee).

![re:parteé title screen](docs/screenshots/title.png)

A point-and-click adventure in the spirit of *Maniac Mansion*, *Zak McKracken* and *The Secret of
Monkey Island*. You're a broke bedroom DJ in New York City with three records, a crackling mixer
and a phone at 1%. Hustle, dig, mix and talk your way from Bushwick to a festival headline set.

- **Five levels:** Bedroom DJ → Underground Hustler → Club DJ → Touring DJ → Superstar DJ
- **Eight mini-games:** beat.Match, crowd.Read, go.Digging, after.Party, buy.Gear, promoter.Talk, mak.Tracks,
  sound.Check. (Eight more are retired from the story but kept in `src/minigames/retired/`.)
- **Real music culture:** a catalog of real records, labels and DJ gear (Pioneer CDJs, Technics
  SL-1210s, KRK and Dynaudio monitors, the Can Electric Taula 4 MR rotary mixer), with release
  details checked against Discogs and Wikipedia.
- **Everything is code:** all art is drawn procedurally in 1990s VGA style (hue-shifted ramps, flat
  colour steps instead of dither dots, posterized light maps with soft bloom, shaded characters with rim
  light and cast shadows) and all sound is synthesized live with the Web Audio API. The game ships no
  image or audio files. (The classic Bayer stipple is still in the code: set `DITHER = true` in
  `src/core/util.js` to bring it back.)

## Play

**On the web:** [**the full game**](https://repartee-umber.vercel.app), all five levels in one save, or
one level at a time:

| Level | |
|---|---|
| [**1: Bedroom DJ**](https://repartee-umber.vercel.app/level1) | Tuesday night in Bushwick to your first gig at Nowhere on Saturday. |
| [**2: Underground Hustler**](https://repartee-umber.vercel.app/level2) | Plasma money, a Meserole St loft party and a dead PA. |
| [**3: Club DJ**](https://repartee-umber.vercel.app/level3) | A Thursday residency at the Halcyon Room and a Sunday record fair. |
| [**4: Touring DJ**](https://repartee-umber.vercel.app/level4) | A flight to Berlin and a 2 AM handover at Halle Neun. |
| [**5: Superstar DJ**](https://repartee-umber.vercel.app/level5) | Headlining the Harbor Lights festival, then sunrise on the pier. |

Level 1 is open to everyone. Each later level page opens once you've finished that level in the full game
(progress is kept in your browser); until then it shows a locked card that links to the full game. An open
level page starts you with a sensible setup (records, cash, gear for that point in the story), has all
eight mini-games, and ends with a link to the next level if you've unlocked it. The full game carries
your crate, cash and fans from level to level.

Link page for social profiles: https://repartee-umber.vercel.app/links

**Offline:** open `dist/index.html` (full game) or `dist/level1.html` … `dist/level5.html` in a browser.
Each is a single self-contained file that works from `file://` or hosted anywhere. On a phone, landscape
gives the full screen; portrait puts the controls under the scene.

Controls: pick a verb, then click something. Click the floor to walk. Right-click looks.
**H** or **Tab** labels everything clickable. **MENU** opens messages, the subway map, your
record crate, your setup, Save game and Load game. **PAUSE** (or the Pause key, or Shift+P) freezes everything,
sound included, and offers Resume, Save, Load, Sound and Quit; switching tabs pauses too. **SND** (or **M**)
turns the sound off and on anywhere, including the title. The game autosaves as you go, and you have three
manual save slots besides.

Title menu: **CONTINUE** (when there is a save), **NEW GAME**, **LOAD GAME** (when a slot holds a game),
**CHAPTER SELECT** (replays the levels you've finished), **EXTRAS** (**JUKEBOX**: every record in the game, with its
story; **MINI-GAMES**: pick a tile, see its card, press PLAY, best scores are kept; **CREDITS**) and **OPTIONS**
(**SOUND**, **HOW TO PLAY**). Arrow keys move, Enter picks, Escape goes back.

## Screenshots

| | |
|---|---|
| ![Level 1: the bedroom in Bushwick](docs/screenshots/level1-bedroom.png) **Level 1, Bedroom DJ.** Apartment 4C, Tuesday 11 PM. A crackling mixer, a neighbor who bangs on the pipe, a phone at 1%. | ![Level 1: the stoop on Jefferson St](docs/screenshots/level1-stoop.png) **Level 1.** The stoop, the bodega and Sal's. Smitty has a "package" for you. |
| ![Level 1: first gig at Nowhere](docs/screenshots/level1-nowhere.png) **Level 1.** Saturday at Nowhere: your first gig, and the bartenders are the crowd. | ![Level 2: the loft party](docs/screenshots/level2-loft.png) **Level 2, Underground Hustler.** A Meserole St loft party, once you've fixed the dead PA. |
| ![Level 3: the Halcyon Room](docs/screenshots/level3-halcyon.png) **Level 3, Club DJ.** Thursday residency at the Halcyon Room. | ![Level 4: a techno club in Berlin](docs/screenshots/level4-berlin.png) **Level 4, Touring DJ.** A flight to Berlin and a 2 AM handover at Halle Neun, a concrete techno hall. |
| ![Level 5: festival main stage](docs/screenshots/level5-mainstage.png) **Level 5, Superstar DJ.** Headlining Harbor Lights, after the main act overruns. | ![Level 5: sunrise on the pier](docs/screenshots/level5-pier.png) **Level 5.** Sunrise on the pier, with everyone who got you there. |

Mini-games:

| | |
|---|---|
| ![beat.Match](docs/screenshots/minigame-beatmatch.png) **beat.Match.** Ride the pitch fader and nudge the platter until the kicks lock. | ![crowd.Read](docs/screenshots/minigame-crowdread.png) **crowd.Read.** Pick the next record for the floor you've got, not the one you want. |
| ![go.Digging](docs/screenshots/minigame-godigging.png) **go.Digging.** Flip the bins, check the vinyl for warps, haggle with Ray. | ![sound.Check](docs/screenshots/minigame-soundcheck.png) **sound.Check.** Doors open in four minutes and the PA hums. Follow the signal chain. |

<img src="docs/screenshots/phone-portrait.png" alt="Portrait phone layout: the scene on top, verbs and inventory below at touch size" width="300">

On a portrait phone the verbs and inventory drop under the scene at touch size.

There is a hidden extra on the title screen that plays official previews of the real records; the walkthrough's appendix says how.

Stuck? [`docs/WALKTHROUGH.md`](docs/WALKTHROUGH.md) (also as [a PDF](docs/WALKTHROUGH.pdf)) gives away every puzzle.

Docs for contributors: [`docs/GUIDE.md`](docs/GUIDE.md) (engine API, paint kit, art and writing style, mini-games, story bible, game analysis),
[`docs/LATEST.md`](docs/LATEST.md) (current status, open work, how to test, history) and research notes in
[`docs/research/`](docs/research/).

A removal-request page is served at `/takedown` (once deployed); it links to the GitHub issue form for requests.

## A note on real people and places

Records, labels, artists, DJs, gear and historic venues are real and referenced as homage. BPMs
are approximate and in-game prices are game values, not market prices. Appearances and dialogue
by real DJs are brief, fictional cameos and imply no endorsement. Every other character, club,
store and company in the story is fictional.

## Repo map

`CLAUDE.md` and `.claude/` hold the Claude Code setup: project rules, a rebuild hook, a commit gate, the `/ship` and
`/record` skills and two read-only review agents.

- `src/`: the game source (`core/` engine, audio and paint kit; `data/` records, gear, lore, style profiles; `acts/` the five levels; `minigames/`; `site/` hosted extra pages).
- `tools/`: build script (`build.mjs`), playtest, walkthrough and measurement tools.
- `tests/`: headless test scripts (see How to test in `docs/LATEST.md`). `node tests/all.mjs` builds to a scratch file and runs every check, printing a pass/fail table.
- `dist/`: built single-file pages, served by Vercel.
- `marketing/instagram/`: the Instagram kit and its posting notes (`POSTING.md`).
- `.github/`: the takedown issue form.
- `docs/GUIDE.md`: main reference on how the game is built and designed.
- `docs/LATEST.md`: current state, open work, decisions, how to test and history.
- `docs/WALKTHROUGH.md` and `docs/WALKTHROUGH.pdf`: the full spoiler walkthrough.
- `docs/research/SOURCES.md`: how the records, gear and lore data were checked.
- `docs/research/MEASUREMENTS.md` (with `record_measurements.json`): measured tempo and key per record.
- `docs/screenshots/`: images used by this README.
