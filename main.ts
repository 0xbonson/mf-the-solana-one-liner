// Entry for the Solana One-Liner Open: one line, written to the grader's output file.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entry =
  "On Solana, a payment to anyone on earth clears before you finish typing the amount, for less than a cent.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
