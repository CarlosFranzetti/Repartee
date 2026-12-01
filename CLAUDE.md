# re:parteé

A pixel-art point-and-click DJ adventure. Plain JavaScript on `window.RP`, canvas + Web Audio. No npm, no
bundler, no dependencies. Live at https://repartee-umber.vercel.app (Vercel serves `dist/` from `main`).

## Layout

- `src/` is the source: `core/` (engine, audio, paint), `game.js`, `acts/`, `minigames/`, `data/` (auto-bundled),
  `site/` (links, takedown, images). `tools/build.mjs` writes `dist/`.
- `dist/` is committed and is what ships. **Every `src/` change needs `node tools/build.mjs` and the rebuilt
  `dist/` in the same commit.** A hook does this after edits; check `git status` shows `dist/` before committing.
- Docs: `README.md`, `docs/GUIDE.md` (how things work), `docs/LATEST.md` (current state, decisions, history),
  `docs/WALKTHROUGH.md`, `docs/research/` (sources and measurements). Don't add new Markdown files; extend these.

## Testing

- `node tests/all.mjs` runs everything (build, smoke, full run, 9 walkthroughs, save/load, regressions, 105 style
  profiles, contrast, perf, CSP, browser UI/audio/stream). About 11 minutes. Run it before every PR.
- Fast checks: `node tests/regress.mjs` (12 s), `node tests/run.mjs` (smoke), `node tests/styles.mjs`.
- Playwright and Chromium are preinstalled; `require("/opt/node-tools/node_modules/playwright")` from scripts.
- Scratch builds while others edit: `node tools/build.mjs --out <file>`.

## Rules the owner set

- **Music is style-level only.** Record loops may share tempo, key, mode, swing, drum kit, bass type, chord
  instrument, generic progressions and density with the real record. Never transcribe a record's melody, bassline,
  hook, lyric or sample, in any mode, including the hidden logo-tap code.
- No donate, PayPal or Cash App links anywhere.
- No Lucasfilm, LucasArts or SCUMM names, logos or trademarks. Say "classic adventure-game menus".
- Catalog BPM values are not changed without the owner's say: mini-games depend on them.
- Leave the owner's claude.ai artifacts alone.
- The owner's email is private: never put it in files, pages or requests.

## Shipping

- Work branch: `claude/repartee-dj-game-dev-8sfca1`. Never push to `main` directly.
- GitHub: `gh api` REST only (`gh pr`, `gh issue` and GraphQL are refused here). Repo: `CarlosFranzetti/Repartee`.
  PR: `gh api repos/CarlosFranzetti/Repartee/pulls --input body.json`; merge: `gh api -X PUT .../pulls/N/merge`.
- After a merge: `git fetch origin main && git checkout -B <branch> origin/main && git push --force-with-lease`.
- Verify the deploy: `curl -sI https://repartee-umber.vercel.app/` shows the CSP header; live pages match `dist/`.
- Commit messages end with the attribution trailers given in the session. No model names anywhere else.
- `/ship` runs this whole sequence.

## Working style

- The owner wants a coordinator with few subagents (at most 3), each editing in its own git worktree under
  `.claude/worktrees/`, split by file ownership. The coordinator commits. Keep them posted in plain language.
- Be honest about uncertainty: nobody in this pipeline can hear audio, so how a loop sounds is the owner's call.
