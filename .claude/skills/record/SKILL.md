---
name: record
description: Tune one record's style profile (tempo feel, key, mode, swing, kit, bass, chords, brightness, density) from its measurements and the owner's listening notes, then test it. Use when the owner says a record sounds wrong or asks to retune a track. Argument: the record id, e.g. /record hardrive_deep_inside.
---

# Record tune-up

Input: a record id from `src/data/records.js` (or `RP.data.records`). `$ARGUMENTS` holds it.

1. Read the record's row in `docs/research/record_measurements.json` (tempo, key, mode, confidence, brightness,
   swing) and its current profile in `src/data/record_styles.js`. Read the owner's note, if any, in the request.
2. Change only style-level fields: `key`, `mode`, `keyVerified`, `swing`, `prog` (generic progressions only),
   `kit`, `bass` (type, busy, register, slide, res, vol), `chords` (inst, rhythm, ext), `lead`, `brightness`,
   `density`, `note`. Never add a note sequence, riff, bassline, hook or lyric from the real record. Never change
   the catalog BPM. Set `keyVerified: true` only when the owner states the key or two measurements agree with
   confidence; otherwise `false` with the reason in `note`.
3. `node tools/build.mjs`, then `node tests/styles.mjs` and confirm the id passes; `node tests/regress.mjs`.
4. Render a short preview the owner can listen to (the browser test harness in `tests/browser.mjs` shows how to
   drive `RP.audio.recordLoop` in Playwright; write the WAV to the scratchpad and send it with SendUserFile).
5. Report: old vs new fields, why, and that only the owner can judge the sound.
