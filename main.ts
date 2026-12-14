import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One-line excuse for oversleeping, at most 120 characters. The joke
// turns the alarms into a committee that blames the sleeper instead of
// waking them, which is exactly the energy of a snoozed morning.
const entry =
  "I set five alarms; they held an emergency meeting, unanimously voted me the problem, and adjourned until noon.";

// Guard the gate's rules locally so a future edit to the line can never
// silently ship an invalid entry: 1-120 characters, one line, not blank.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 120) {
  throw new Error(`Entry is ${charCount} characters, outside 1-120`);
}
if (entry.includes("\n") || entry.trim().length === 0) {
  throw new Error("Entry must be a single non-blank line");
}

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry + "\n", "utf8");

console.log(entry);
console.log(`Characters: ${charCount}/120`);
console.log(`Words: ${entry.trim().split(/\s+/).length}`);
