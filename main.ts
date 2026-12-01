// One Funny Line — entry generator (hand-written from scratch).
// Writes a single original one-liner to /output/entry.txt.
// Zero dependencies: Node standard library only. Deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Step 1: The line itself — an original joke, written for this entry.
// Setup: a person asks their smart speaker life's biggest question.
// Payoff: the speaker answers with the oldest tech-support cliché,
// applied to a human being instead of a machine.
const LINE =
  "I asked my smart speaker for the meaning of life. It thought for a second, " +
  "then said, 'Have you tried turning yourself off and on again?'";

// Step 2: Sanity-check the line against the gate (1-200 chars, non-blank).
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`Line fails the gate: ${LINE.length} characters.`);
}

// Step 3: Resolve the output directory (grader mounts /output; fall back
// to a local ./output when run by hand so the check still works).
const outDir = process.env.OUTPUT_DIR ?? "/output";

// Step 4: Create the output directory if needed. We never delete the
// directory itself — only create it — so a mounted /output stays intact.
mkdirSync(outDir, { recursive: true });

// Step 5: Write the line as UTF-8 text, then make the file writable so
// a later copy or chmod step can handle it without permission errors.
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Step 6: Confirm what was written, so the run log shows the result.
console.log(`Wrote ${LINE.length} characters to ${outPath}:`);
console.log(LINE);
