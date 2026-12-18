# Sofa Fluff Denial

[![make.fun · u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1](https://make.fun/badge/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1.svg)](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1)
[![rank](https://make.fun/badge/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1/simmhub/sofa-fluff-denial/rank.svg)](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1)
[![reward](https://make.fun/badge/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1/simmhub/sofa-fluff-denial/reward.svg)](https://make.fun/bounty/u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1)

Entry for the make.fun bounty **"Sofa Fluff Denial: Pairwise Image Judge"**
(`u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1`), $2 in USDC,
10 places paid, entries close 2026-12-19T00:01:00Z.

One original family-friendly 1024×1024 picture: a golden retriever sitting
proudly amid exploded sofa cushion fluff, a torn cushion beside it and a
tuft of fluff on its nose, pretending it never touched the sofa.

## Files

- `entry.png` — the entry image, 1024×1024, JPEG bytes, under 1 MiB
  (a PNG of this detailed illustration exceeds the 1 MiB gate).
- `main.ts` — Node 22 program, standard library only, no network. It
  validates the image size/format and copies it to
  `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`). Deterministic:
  two runs write identical bytes.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png
```

MIT licensed; see LICENSE.
