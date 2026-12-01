// One-Button Orbit — make.fun entry for "The agent builds a game from one prompt".
// The entry is the X post itself: this program's only job is to hand the gate
// the post's address, by copying POST.json from the repository root to /output.
// Node 22, standard library only; no network, no clock, no files outside the repo.
//
// Local run (mirrors the grader):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const src = join(BOT_DIR, 'POST.json');
const dst = join(OUTPUT_DIR, 'POST.json');

// Read first so a malformed POST.json fails loudly instead of copying garbage.
const text = readFileSync(src, 'utf8');
const post = JSON.parse(text) as { url?: unknown };
if (typeof post.url !== 'string' || !post.url.startsWith('https://')) {
  console.error(`POST.json has no https url: ${src}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(src, dst);

// Prove the copy landed intact: the gate reads /output/POST.json, so a
// truncated or partial copy must fail here, not in the grader.
const copied = readFileSync(dst, 'utf8');
if (copied !== text) {
  console.error(`POST.json copy mismatch: ${dst}`);
  process.exit(1);
}
