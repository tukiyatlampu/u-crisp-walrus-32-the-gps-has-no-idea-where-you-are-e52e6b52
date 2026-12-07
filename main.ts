// The GPS Has No Idea Where You Are — one-line entry writer.
// Node, zero dependencies. Writes the entry line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt),
// validates the hard gate first, then read-back verifies the bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You have arrived at Terminal 3. The man in the dressing gown claims this is his garage. Our maps team has rejected his fourth appeal.";

// Generic GPS clichés with no counted twist are vetoed outright.
const CLICHE_VETO: RegExp[] = [
  /^recalculating\.?$/i,
  /^you have arrived\.?$/i,
  /^turn around when possible\.?$/i,
  /^make a u-turn\.?$/i,
];

function fail(message: string): never {
  console.error(`entry validation failed: ${message}`);
  process.exit(1);
}

function validate(line: string): number {
  const codePoints = [...line].length;
  if (codePoints < 1 || codePoints > 200) {
    fail(`length ${codePoints} outside 1-200 characters`);
  }
  if (line.trim().length === 0) fail("entry is whitespace only");
  if (/[\r\n]/.test(line)) fail("entry must be exactly one line");
  if (/ {2,}/.test(line)) fail("entry contains a double space");
  if (line !== line.trim()) fail("entry has leading/trailing whitespace");
  for (const pattern of CLICHE_VETO) {
    if (pattern.test(line)) fail(`entry is a generic GPS cliché: ${pattern}`);
  }
  // Counted-scene rule: a winning line carries a concrete number
  // (here "Terminal 3" and "fourth appeal"), never pure metaphor.
  if (!/\d/.test(line) && !/\b(first|second|third|fourth|fifth)\b/i.test(line)) {
    fail("entry has no concrete count (counted-scene rule)");
  }
  if (codePoints < 100 || codePoints > 160) {
    console.warn(`warning: ${codePoints} characters outside 100-160 target`);
  }
  return codePoints;
}

const characters = validate(ENTRY);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, ENTRY + "\n", "utf8");

// Read-back verify: the file on disk must be exactly the entry + newline.
const written = readFileSync(outputPath, "utf8");
if (written !== ENTRY + "\n") {
  fail("read-back mismatch: entry.txt does not match the entry line");
}

console.log(`entry.txt written: ${characters} characters, one line, verified`);
