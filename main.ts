// Sofa Fluff Denial — entry program for make.fun
// Bounty: u-bryanphan-sofa-fluff-denial-pairwise-image-judge-48346fd1
// Node 22, standard library only, no network.
// Copies the committed 1024x1024 entry image (JPEG bytes, <= 1 MiB)
// to $MAKEFUN_OUTPUT_DIR/entry.png (default /output). Deterministic:
// every run writes identical bytes.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const dest = join(outDir, "entry.png");

const bytes = readFileSync(source);
if (bytes.length > 1024 * 1024) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB limit`);
}
// JPEG magic bytes (FF D8 FF) — the image gate accepts a whole PNG or JPEG.
if (!(bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff)) {
  throw new Error("entry.png does not start with JPEG magic bytes");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, dest);

const written = statSync(dest).size;
if (written !== bytes.length) {
  throw new Error(`copy mismatch: wrote ${written} of ${bytes.length} bytes`);
}
console.log(`wrote ${dest} (${written} bytes)`);
