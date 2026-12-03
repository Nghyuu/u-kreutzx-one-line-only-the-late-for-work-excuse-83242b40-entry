// Late-for-work excuse entry: writes exactly one line to the grader output dir.
// Paths come from MAKEFUN_OUTPUT_DIR (env) and import.meta.url — never process.cwd().
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const excuse =
  "My smart speaker started a true-crime podcast at full volume and I couldn't leave until I knew who did it.";

// Keep the module anchored to its own location, not the caller's working dir.
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
// No trailing newline: the 106 characters are the whole entry.
writeFileSync(target, excuse, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // Best effort only; the file content is what counts.
}
