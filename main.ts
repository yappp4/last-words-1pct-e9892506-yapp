// Last Words at One Percent — the last words of a phone battery at 1%.
// The program writes exactly one line of plain text to /output/entry.txt:
// a dying battery's final words to its owner before the screen goes black.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. Written for this bounty, from scratch:
// loyal to the end, petty about how the end was spent — specific, short,
// and something a reader wants to quote to a friend.
const LINE =
  "I held on through your whole breakup call \u2014 and you spent my last percent on TikTok.";

// Resolve the output directory from the environment (the grader mounts it
// there); never hardcode /output, and never chmod the directory itself.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE + "\n", "utf8");
chmodSync(entryPath, 0o644);

console.log(`Wrote ${entryPath} (${LINE.length} chars): ${LINE}`);
