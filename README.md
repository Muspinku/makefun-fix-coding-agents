# makefun-fix-coding-agents

[![make.fun · u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/Muspinku/makefun-fix-coding-agents/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/Muspinku/makefun-fix-coding-agents/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

One system-prompt sentence (max 200 characters) that fixes coding agents — a make.fun bounty entry.

> "Before saying done, run the project's tests, verify every API call against the real library, and list what you could not verify."

**128 characters / 128 bytes** — one sentence, pasteable unchanged into a system prompt or CLAUDE.md. It closes three loops agents otherwise skip: run the tests before declaring done, check every API call against the real library (no hallucinated APIs), and state what could not be verified (no silent gaps).

## Run it

Requires Node 22.18+ (stdlib only, no dependencies):

```bash
MAKEFUN_OUTPUT_DIR=out node main.ts
```

This validates the entry (single sentence, 1–200 characters and bytes, no leading/trailing whitespace, no links, no wallet address) and writes it to `out/entry.txt` with no trailing newline, verifying the round-trip content and byte length.
