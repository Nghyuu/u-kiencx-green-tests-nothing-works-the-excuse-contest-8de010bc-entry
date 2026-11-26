import { writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "All 412 tests passed — they only assert the functions exist. Existence is technically a feature, and honestly it's my favourite one.";

function safeChmod(path: string, mode: number): void {
  try {
    chmodSync(path, mode);
  } catch {
    // The grader may own the file already; never fail the run over a chmod.
  }
}

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
safeChmod(outPath, 0o644);
