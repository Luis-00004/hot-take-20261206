// Hot Take — make.fun bounty u-pucuys-hot-take-adf310bb
// Writes one line (1-199 chars): Luis's most controversial but true take
// on AI coding agents, as a single unhedged sentence, to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "AI coding agents did not kill code review; they moved it to the diff nobody has time to read.";

// The sealed gate only accepts 1-199 chars of non-whitespace text;
// fail loudly here instead of shipping an entry the judge never sees.
if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`Entry is ${ENTRY.length} chars; must be 1-199 non-blank chars.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
