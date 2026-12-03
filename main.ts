// Entry program for the make.fun bounty "The agent builds a game from one prompt"
// (post-x-the-agent-builds-a-game-from-20261202-0800), Node 22, standard library only.
//
// The entry is the X post itself: a short video of an AI coding agent building a
// tiny browser game (NEON DODGE, source in game.html) from one prompt, ending with
// make.fun's referral end card. This program's only job is to copy POST.json —
// which names the post's address on X — from the repository root to
// /output/POST.json, where the house reads it and then reads the post from X.
// Nothing written here about the post is scored.
//
// Local run (outside the grader's container):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// POST.json must name a real X post: https://x.com/<handle>/status/<id>
// (twitter.com, www./mobile. prefixes and /i/web/status/<id> also read).
// The starter placeholder fails this on purpose, so a forgotten edit is loud.
const POST_URL =
  /^https?:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15}\/status|i\/web\/status)\/\d+([?#].*)?$/;

const postPath = join(BOT_DIR, 'POST.json');
let post: { url?: unknown };
try {
  post = JSON.parse(readFileSync(postPath, 'utf8'));
} catch (err) {
  console.error(`POST.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
if (typeof post.url !== 'string' || !POST_URL.test(post.url)) {
  console.error(`POST.json does not name an X post address: ${JSON.stringify(post.url)}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postPath, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
