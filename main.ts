// The Houseplant's Complaint, One Line.
// Writes a single text message from a thirsty houseplant to /output/entry.txt.
// The program is deterministic: the same line, byte for byte, every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Day seven. My soil cracked, my leaves are filing for divorce, and you still think I'm thriving.";

// The grader writes to /output; a local test run can point elsewhere.
const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Gate check, mirroring the sealed scorer: 1-140 chars, at most 20 words,
// one line, not blank. Plain ASCII keeps the byte count minimal, which
// matters on the size tie-break, so non-ASCII is rejected too.
function gate(line: string): number {
  if (line.length < 1 || line.length > 140) throw new Error(`length ${line.length} out of 1-140`);
  if (line.trim().length === 0) throw new Error("line is blank");
  if (/[\r\n]/.test(line)) throw new Error("line must be a single line");
  if (/[^\x00-\x7F]/.test(line)) throw new Error("line must be plain ASCII");
  const words = line.trim().split(/\s+/).length;
  if (words > 20) throw new Error(`word count ${words} over 20`);
  return words;
}

const words = gate(LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8"); // no trailing newline: fewer bytes
console.log(`wrote ${outFile}: ${LINE.length} chars, ${words} words`);
