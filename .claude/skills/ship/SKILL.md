---
name: ship
description: Build, run every test, commit, push, open and merge the PR, reset the work branch, and verify the live deploy and security headers. Use when the owner says ship, deploy, "PR merge and deploy" or "push and deploy".
disable-model-invocation: true
---

# Ship

Run these in order. Stop and report at the first failure; never skip a step to get green.

1. `git status --short`: nothing unexpected. `node tools/build.mjs`; `git status` must show `dist/` matching `src/`.
2. `node tests/all.mjs` (about 11 minutes; run in the background). All steps must PASS. Paste the summary table.
3. Commit with a plain-English message (what changed and why, one line per change) and the session's attribution
   trailers. Push: `git push -u origin <branch>`, retry network errors up to 4 times.
4. Open the PR with `gh api repos/CarlosFranzetti/Repartee/pulls --input <json>` (title, head, base `main`, body
   with Summary and Test plan, ending with the session's PR footer). Wait for the Vercel status on the head commit:
   `gh api repos/CarlosFranzetti/Repartee/commits/<sha>/status --jq .state` must be `success`.
5. Merge: `gh api -X PUT repos/CarlosFranzetti/Repartee/pulls/<n>/merge -f merge_method=merge`.
6. Reset the branch: `git fetch origin main && git checkout -B <branch> origin/main && git push --force-with-lease -u origin <branch>`.
7. Wait for the production status on the merge commit to be `success`, then verify:
   - `curl -sI https://repartee-umber.vercel.app/` shows `content-security-policy`, `x-content-type-options`,
     `referrer-policy`, `permissions-policy`.
   - `curl -sL <site>/<page> | sha1sum` equals `sha1sum dist/<page>.html` for index, level1..5, links, takedown
     (level pages redirect `.html` to clean URLs; follow with `-L`).
   - Load the live site in Playwright, read the title menu, start a new game, confirm no page errors.
8. Tell the owner in plain language: what shipped, the test table, the PR link, and anything only they can do.
