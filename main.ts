// main.ts — entrypoint for news-image-20261203.
//
// The entry is a pre-rendered broadsheet image: this program copies
// entry.png (shipped in the repository) to /output/entry.png after
// checking it against the competition gate — whole PNG, 1024x1024,
// at most 1 MiB. No network, no timestamps, no randomness: two runs
// write identical bytes. Node 22, standard library only.
// Authored from scratch for this bounty.

import { copyFile, mkdir, readFile, stat } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, 'entry.png');
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const OUT = join(OUT_DIR, 'entry.png');

const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const MAX_BYTES = 1048576;

function u32be(b: Uint8Array, at: number): number {
  return ((b[at]! << 24) | (b[at + 1]! << 16) | (b[at + 2]! << 8) | b[at + 3]!) >>> 0;
}

function checkPNG(bytes: Uint8Array): string[] {
  const problems: string[] = [];
  if (bytes.length < 24) problems.push('file too short to be a PNG');
  if (!PNG_MAGIC.every((v, i) => bytes[i] === v)) problems.push('bad PNG magic bytes');
  if (bytes.length >= 24 && String.fromCharCode(...bytes.subarray(12, 16)) !== 'IHDR') {
    problems.push('first chunk is not IHDR');
  }
  if (bytes.length >= 24) {
    const w = u32be(bytes, 16);
    const h = u32be(bytes, 20);
    if (w !== 1024 || h !== 1024) problems.push(`dimensions ${w}x${h}, expected 1024x1024`);
  }
  if (bytes.length > MAX_BYTES) problems.push(`size ${bytes.length} bytes exceeds 1 MiB`);
  return problems;
}

async function main(): Promise<void> {
  const bytes = await readFile(SRC);
  const problems = checkPNG(new Uint8Array(bytes));
  if (problems.length > 0) {
    throw new Error(`entry.png fails the gate: ${problems.join('; ')}`);
  }
  await mkdir(OUT_DIR, { recursive: true });
  await copyFile(SRC, OUT);
  const out = await stat(OUT);
  console.log(`copied entry.png (${out.size} bytes) -> ${OUT}`);
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
