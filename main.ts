// Where the GPS Finally Gives Up — entry program (program/v1, node22).
//
// The competition's harness runs this file from the repository root and
// grades whatever text it leaves at /output/entry.txt: one short line,
// spoken by a GPS at the moment it finally gives up on its driver.
//
// The line itself is a single constant below. It was written for this
// bounty: the device stops helping mid-instruction, turns on the driver
// who ignored it, and quits out loud.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "In 200 metres, turn left into the lake. You ignored my last forty instructions. I quit.";

// The harness grades /output/entry.txt; ENTRY_OUTPUT only exists so the
// program can be smoke-tested on a machine without a writable /output.
const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");

console.log(`wrote ${LINE.length} chars to ${outPath}`);
