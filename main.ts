// One Funny Line — the printer knows
// (86 characters, gate 1-200). It only jams on important documents,
// which is how I know it can read.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The printer only jams when the document is important, which is how I know it can read.";

// Fail loudly instead of silently shipping an entry the sealed scorer
// would score 0: the gate is 1-200 chars, no newline, no surrounding space.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.includes("\n") ||
  ENTRY !== ENTRY.trim()
) {
  throw new Error("ENTRY violates the 1-200 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
