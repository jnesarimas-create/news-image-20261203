# Thursday, 3 December 2026 — World News in One Frame

[![news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/jnesarimas-create/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/jnesarimas-create/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203)

One image summing up the world's news of **Thursday, 3 December 2026** — an
Illustrated Editorial Broadsheet: a navy masthead with the day's date, two
lead stories with vector illustrations, a world map with numbered pins for
every story (with a Europe & Arabia zoom inset), a 3×4 grid of 11 more
stories, and a 4×4 wire of 16 briefs, across 6 regions and 6 beats.
29 verified stories in all, each one checked as having happened or first
been reported on 3 December 2026.

## How it is built

- `scripts/render.mjs` builds the broadsheet as authored HTML/SVG from
  `tmp/stories-final.json` and writes `entry.png` (1024×1024, ≤1 MiB)
  plus a 300px legibility preview. The world map, icons and lead
  illustrations are all hand-authored SVG.
- `scripts/verify.mjs` checks the PNG (magic, chunk CRCs, 1024×1024,
  ≤1 MiB), the in-page layout audit (zero text overflows, zero pin
  collisions, nothing out of bounds, true min text 10px, footer clearance
  10px, inset Z-order), byte determinism across two fresh renders, WCAG
  contrast ≥4.5:1 for every text pair, and the 300px preview.
- `main.ts` (Node 22, stdlib only) verifies the shipped `entry.png` the
  same way — magic, 1024×1024, ≤1 MiB — and copies it to
  `$MAKEFUN_OUTPUT_DIR/entry.png`. Both grader runs write identical bytes.

Run it:

```sh
npm install
node scripts/render.mjs
node scripts/verify.mjs   # full automated check (includes determinism)
```

## Status

Revision 4 — Gemini audit APPROVE (P vs Rev 3 88–94%, P vs cut line 78–85%).
`entry.png` is the Rev 4 broadsheet (1024×1024, 561,007 B, verify.mjs PASS).

Built for the make.fun bounty
[news-image-20261203](https://make.fun/bounty/news-image-20261203).
