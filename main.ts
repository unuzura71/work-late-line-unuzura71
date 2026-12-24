// A one-line excuse for being late to work.
//
// The gate accepts UTF-8 text of 1 to 140 characters in
// /output/entry.txt, not only white space. The excuse is checked
// against that limit before it is written, so a future edit that
// breaks the gate fails loudly here instead of at grading.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late — I was stuck in a dream meeting and couldn't leave until we agreed on the action items.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

// Count Unicode code points rather than UTF-16 units, matching how
// the gate counts characters. A one-line excuse must also stay on
// one line, so an embedded newline is rejected even though the
// gate itself would let it through.
function checkGate(text: string): void {
  const charCount = [...text].length;
  if (
    charCount < MIN_CHARS ||
    charCount > MAX_CHARS ||
    text.trim().length === 0 ||
    text.includes("\n")
  ) {
    throw new Error(`excuse fails the gate: ${charCount} characters`);
  }
}

checkGate(EXCUSE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
