// One Line Only: The Late-for-Work Excuse Contest — entry 2
// "Stuck in the Lift with the CEO's Dog"
//
// The program writes exactly one line of text — a single-sentence excuse
// for being late to work — to $MAKEFUN_OUTPUT_DIR/entry.txt. Nothing is
// read from anywhere else; the line below is the whole entry.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, spoken straight-faced at the office door.
const LINE =
  "I got stuck in the lift with the CEO's dog and it turns out I'm the one who needed the emotional support animal.";

// The grader hands us the output directory through the environment.
// There is no fallback: without it we refuse to run.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir === undefined || outDir === "") {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Create the output directory if needed. Never remove it.
mkdirSync(outDir, { recursive: true });

// Write the single line with no trailing newline, so the file holds
// exactly the excuse and nothing else.
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");

// The grader collects the file as another user, so make it world-readable.
// Only the file is chmodded, never the directory, and any failure here
// must not undo the write above.
try {
  chmodSync(entryPath, 0o644);
} catch {
  // Best effort only; the entry file is already written.
}
