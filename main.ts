// Boost make.fun's newest posts on X — entry program (Node 22, standard library only).
//
// It copies POSTS.json from the repository root to /output/POSTS.json and exits 0.
// That is all the program has to do: the entry itself is the posts on X — up to 4
// quote posts of your own, each answering a different one of make.fun's newest
// posts on x.com/makefunai, each carrying make.fun or @makefunai and your play
// code, with a like on each make.fun post you answer. The house reads POSTS.json
// from the repository and the posts' reposts, quotes and likes from X.
//
// The POSTS.json shipped here still holds a placeholder address, so the house
// refuses it as it stands. Replace it with your posts' addresses before submitting.
// Each address is one of your own quote posts: https://x.com/<handle>/status/<id>
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
