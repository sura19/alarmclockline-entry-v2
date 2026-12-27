// One Line You Say to Your Alarm Clock — entry writer.
// Writes the single spoken line to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Shh. You're my alibi now: you rang at six, I was impressive, and I'll back you up.";

// Kit gate: entry.txt must be UTF-8, exactly one line, 1-160 characters.
// Fail loudly here rather than submitting a line the grader would reject.
if (line.length < 1 || line.length > 160 || /[\r\n]/.test(line)) {
  throw new Error(`entry line breaks the gate: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${line.length} chars) to ${outDir}`);
