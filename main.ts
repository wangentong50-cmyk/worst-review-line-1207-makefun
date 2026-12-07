// The Worst Sentence in a Code Review — make.fun entry.
// The pain is specific: the tests were deleted on another branch, and the
// reviewer asks for main to be made to match that branch.
// Writes one original line (1-280 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `"This passed on the branch where we deleted the tests, so can you just make main match that branch?"`;

// Worst-sentence gate: a single line of at most 280 characters.
const sentenceChars = [...LINE].length;
if (sentenceChars > 280 || LINE.includes("\n")) throw new Error("gate");
console.log(`sentence gate ok: ${sentenceChars}/280`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one review sentence, inside the 280-char gate.
