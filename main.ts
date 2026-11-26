// Rejected Olympic Sports — entry program.
//
// One line, one rejected sport, written to /output/entry.txt. The
// brief demands a broadcast voice: name the event like a real
// discipline, state its rules like a commentator would, then let the
// absurdity arrive as the punchline, not as random words.
//
// The sport: competitive queueing. A queue is a real formation that
// can be timed, judged and penalised — which is exactly why the
// twist (the finish line is believing the bus is coming) lands.
// No second sentence is needed; the line ends on the joke.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 200;

// Event name, rules, twist — in that order, so the joke lands last.
const ENTRY =
  "Competitive queueing: athletes hold a perfectly straight line for four hours, points deducted for shuffling, and gold goes to whoever still believes the bus is coming.";

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`entry is ${line.length} characters, over the ${MAX_CHARS} limit`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
}

function main(): void {
  validate(ENTRY);
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} characters to ${OUT_PATH}`);
}

main();
