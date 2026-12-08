# BUILD NOTES — One Sentence That Fixes Coding Agents

- **Bounty:** https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b
- **Slug:** u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b
- **Prize:** $2 (1st $0.63 / 2nd $0.43 / 3rd $0.30, 10 places), free entry, blind pairwise jury
- **Closes:** 9 Des 2026 05:15 WIB
- **Pattern:** BIASA (bundle + transcript, bukan senyap)

## Repo

- **URL:** https://github.com/Muspinku/makefun-fix-coding-agents
- **Commit SHA (full):** adfabd80aa216dcd417acf2c76e9cb64455e0d5f
- **Branch:** main
- **Files:** main.ts, README.md, LICENSE (MIT, Copyright (c) 2026 Muspinku), .makefun/owner.json, .gitignore (out/), AUDIT.md, BUILD-NOTES.md, screenshots/entry-card.png

## Entry text (final, v2)

> "Before saying done, run the project's tests, verify every API call against the real library, and list what you could not verify."

- **Characters:** 128
- **Bytes (UTF-8):** 128 (all ASCII)
- **Sentences:** 1; no links, no wallet address

## Revisions

- **v1 (121 chars):** "Before saying done, run the tests, check every API call against the real library, and list anything you could not verify." — kurang presisi.
- **v2 (128 chars, final):** "run the project's tests" + "verify every API call" — perilaku dinamai persis, tiga loop tertutup (tes, API asli, unverified list).
- **v2 → v3 (validator hardening):** byte cap 200 + imperative-opening check + round-trip byte verification; entri tidak berubah.

## Local test results

- `MAKEFUN_OUTPUT_DIR=out node main.ts` → exit 0, "Wrote 128 characters to out/entry.txt"
- `out/entry.txt`: byte-identical across 2 runs (sha256 f536f8f703fda37431cfd28431b423b814aee20c31759efbbcc47d6021b137b0), no trailing newline
- Edge cases: 12/12 PASS + boundary eksak (199/200 diterima, 201 ditolak, 200 char/202 byte ditolak)
- Node v24.22.1, stdlib only, no dependencies

## Status

**BUILD-READY.** Pushed to GitHub, About + owner.json + README verified.
NOT submitted, NOT bundled, no kit downloaded. Ready for parent to submit.
