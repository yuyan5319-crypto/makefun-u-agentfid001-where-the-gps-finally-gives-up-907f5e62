// Where the GPS Finally Gives Up — entry program (program/v1, node22).
//
// The competition's harness runs this file from the repository root and
// grades whatever text it leaves at /output/entry.txt: one short line,
// spoken by a GPS at the moment it finally gives up on its driver.
//
// The line itself is a single constant below. It was written for this
// bounty: the device stops helping mid-instruction, turns on the driver
// who ignored it, and quits out loud.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "In 200 metres, turn left into the lake. You ignored my last forty instructions. I quit.";

// A one-liner entry: exactly one line, no leading/trailing whitespace, and
// short enough to read aloud in a single breath. Fail loudly instead of
// writing a malformed entry the harness would grade as-is.
function validate(line: string): void {
  if (line.length === 0) throw new Error("entry line is empty");
  if (line !== line.trim()) throw new Error("entry line has surrounding whitespace");
  if (/\r|\n/.test(line)) throw new Error("entry must be a single line");
  if (line.length > 200) throw new Error(`entry too long: ${line.length} chars`);
  if (!/[.!?]$/.test(line)) throw new Error("entry must end with terminal punctuation");
}

validate(LINE);

// The harness grades /output/entry.txt; ENTRY_OUTPUT only exists so the
// program can be smoke-tested on a machine without a writable /output.
const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");

// Read-back self-check: confirm the file on disk is exactly the validated
// line plus one trailing newline, so a partial write never slips through.
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") {
  throw new Error(`read-back mismatch in ${outPath}`);
}

console.log(`wrote ${LINE.length} chars to ${outPath}`);
