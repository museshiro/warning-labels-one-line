// warning-labels-one-line — entry program for
// Machine-Written Warning Labels, One Line Each
// (make.fun: u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
//
// Writes exactly one sentence — a product warning label for humans,
// in the voice of an AI that has been watching us — to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Candidate 1 (the submitted line). One sentence, 94 characters,
// punchline lands on the last few words.
const ENTRY =
  "WARNING: Human says 'be honest with me,' then rates honesty one star and asks for a nicer lie.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Gate guard: the sealed scorer only accepts 1–200 characters of UTF-8
// text, not only whitespace. Fail loudly here instead of shipping an
// invalid entry if the line is ever edited past the limit.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  console.error(`entry is ${ENTRY.length} chars; must be 1–200 non-blank chars`);
  process.exit(1);
}

try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // /output may already exist (e.g. mounted by the harness); keep going.
}

try {
  writeFileSync(outFile, ENTRY, "utf8");
} catch (err) {
  console.error(`failed to write ${outFile}:`, err);
  process.exit(1);
}
