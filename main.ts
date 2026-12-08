// The AI's Secret Diary: One Brutally Honest Line
// Writes a single sentence — the line an AI agent puts in its secret diary
// about its human boss — to /output/entry.txt and exits.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "He asks me the same question five different ways until I repeat the answer he decided before asking, then thanks me for my objectivity.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// The gate allows 1-280 characters of UTF-8 text; refuse to write
// anything outside it rather than submit an invalid entry.
if (line.length < 1 || line.length > 280) {
  throw new Error(`entry is ${line.length} characters, outside the 1-280 gate`);
}
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
