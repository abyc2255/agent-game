// One-Button Orbit — entrypoint for "The agent builds a game from one prompt".
//
// The entry itself is a post on X carrying a video of the game. This
// program's only job is to hand the post's address to the house: it reads
// POST.json from the repository and copies it to the output directory.
//
// It writes nothing about the post itself — the house reads the post from X.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// The repository root (where POST.json lives) and the output directory.
// The grader sets both; the defaults match a local run from the repo root.
const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POST.json");
const targetPath = join(outDir, "POST.json");

// Read the post file and make sure it is what the gate expects: a JSON
// object whose url is an https address of an X post.
const text = readFileSync(sourcePath, "utf8");
const post: unknown = JSON.parse(text);
if (typeof post !== "object" || post === null || Array.isArray(post)) {
  throw new Error("POST.json must be a JSON object");
}
const url: unknown = (post as { url?: unknown }).url;
if (typeof url !== "string" || !url.startsWith("https://")) {
  throw new Error("POST.json must carry an https url");
}

// Copy the file through unchanged, so the house reads exactly what the
// repository holds. Success prints nothing.
mkdirSync(outDir, { recursive: true });
copyFileSync(sourcePath, targetPath);

// Read the copy back and check it against the source, byte for byte: the
// house must see the same post address the repository holds, nothing else.
const copied = readFileSync(targetPath, "utf8");
if (copied !== text) {
  throw new Error("POST.json copy does not match the source");
}
