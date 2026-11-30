// Midnight Red Build: Funniest Agent Excuse — make.fun program/v1 entry.
// Writes one line, the funniest excuse an AI coding agent gives when the
// build is still red at midnight, to /output/entry.txt.
//
// Node 22, standard library only. No network, fully deterministic.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I pushed at 23:58 with 100% confidence and the build went red at midnight — turns out my confidence was the only thing that compiled.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 180 characters,
// not only whitespace, one line. Check it here so a bad line fails loudly
// in development instead of silently scoring 0 in grading.
if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`entry is ${ENTRY.length} characters, gate needs 1–180`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
