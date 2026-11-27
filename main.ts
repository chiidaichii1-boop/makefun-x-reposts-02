// makefun-x-reposts-02 entrypoint: copy POSTS.json to the output dir.
//
// The list of Irul's X posts lives in POSTS.json next to this file. This
// program validates every address and copies the file byte-for-byte to
// $MAKEFUN_OUTPUT_DIR/POSTS.json (fallback /output).
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUTPUT_NAME = "POSTS.json";
const MAX_POSTS = 15;

const STATUS_RE = /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/[0-9]+$/;

function findPostsFile(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  const candidates = [join(here, OUTPUT_NAME), join(process.cwd(), OUTPUT_NAME)];
  for (const p of candidates) {
    if (existsSync(p)) return p;
  }
  throw new Error(
    `cannot find ${OUTPUT_NAME} next to main.ts or in the working directory`,
  );
}

function main(): void {
  const src = findPostsFile();
  const raw = readFileSync(src, "utf8");
  const data: unknown = JSON.parse(raw);
  if (typeof data !== "object" || data === null || !("posts" in data)) {
    throw new Error(`${OUTPUT_NAME} must be an object with a "posts" array`);
  }
  const posts = (data as { posts: unknown }).posts;
  if (!Array.isArray(posts)) {
    throw new Error(`${OUTPUT_NAME} "posts" must be an array`);
  }
  if (posts.length === 0 || posts.length > MAX_POSTS) {
    throw new Error(
      `${OUTPUT_NAME} must list between 1 and ${MAX_POSTS} posts, got ${posts.length}`,
    );
  }
  const seen = new Set<string>();
  for (const post of posts) {
    if (typeof post !== "string" || !STATUS_RE.test(post)) {
      throw new Error(`invalid post address: ${String(post)}`);
    }
    if (seen.has(post)) {
      throw new Error(`duplicate post address: ${post}`);
    }
    seen.add(post);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  copyFileSync(src, join(outDir, OUTPUT_NAME));
  console.log(`wrote ${posts.length} post addresses to ${join(outDir, OUTPUT_NAME)}`);
}

main();
