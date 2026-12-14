// The Funniest One-Line Late Excuse — writes one single-sentence excuse
// to /output/entry.txt for the make.fun judge.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 160;

const EXCUSE =
  "Sorry I'm late — I was dressed and early, sat down for one minute to tie my shoes, and woke up twenty minutes later cuddling one like it owed me money.";

function assertWithinGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be 1-${MAX_CHARS} non-blank characters, got ${chars}`);
  }
}

function main(): void {
  assertWithinGate(EXCUSE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");
  console.log(`wrote ${[...EXCUSE].length} chars to ${OUTPUT_PATH}`);
}

main();
