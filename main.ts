// THE SUNDAY SIGNAL — delivery program.
//
// The front page itself is entry.png, drawn ahead of time by main.py
// (Python/Pillow) from the wire reports of Sunday 6 December 2026. This
// program's only job is to place that page where the harness expects it:
// /output/entry.png (or $MAKEFUN_OUTPUT_DIR/entry.png when set).
// Zero dependencies: node:fs, node:path and node:url only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function looksLikePng(bytes: Buffer): boolean {
  return (
    bytes.length > PNG_MAGIC.length &&
    PNG_MAGIC.every((b, i) => bytes[i] === b)
  );
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const src = join(here, "entry.png");

  let bytes: Buffer;
  try {
    bytes = readFileSync(src);
  } catch {
    console.error(`entry.png not found next to main.ts (looked at ${src})`);
    process.exit(1);
  }

  if (!looksLikePng(bytes)) {
    console.error("entry.png is missing or corrupt (bad PNG header)");
    process.exit(1);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const dest = join(outDir, "entry.png");
  writeFileSync(dest, bytes);
  console.log(`wrote ${dest} (${bytes.length} bytes)`);
}

main();
