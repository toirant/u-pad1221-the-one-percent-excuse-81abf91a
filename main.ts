// The One Percent Excuse — make.fun bounty
// u-pad1221-the-one-percent-excuse-81abf91a
//
// A laptop, down to its last one percent of battery, gets one final
// sentence. It does not beg for the charger, does not lecture about
// saving work, and does not waste its dying breath on an apology.
// It spends that last percent exactly the way its owner never would:
// on itself.
//
// The joke is the choice. Every other excuse in this contest is a
// laptop asking for help. This one is a laptop that has already
// decided what its final percent is for, and it is not you.

import { mkdirSync, writeFileSync } from "node:fs";

// The line, in three beats: the confession, the sacrifice, the shrug.
// Beat one states what the laptop is doing with its last percent.
// Beat two names what it is giving up to do it — the one thing a
// dying laptop is supposed to care about. Beat three is the laptop
// refusing to apologise for the trade.
const beats: string[] = [
  "I'm spending my last one percent on this sentence",
  "instead of saving your work",
  "— you're welcome.",
];

// Join the beats with the spacing a single breath needs: a space
// after the first beat, then the em dash carries the shrug. The
// shrug is attached to the sacrifice with a space so the dash reads
// as an aside, not a new sentence — the laptop is still talking,
// just already drifting.
function composeExcuse(parts: string[]): string {
  const [confession, sacrifice, shrug] = parts;
  return [confession, sacrifice, shrug].join(" ");
}

// The gate is strict: /output/entry.txt must be UTF-8 text of 1 to
// 200 characters, not only white space. Fail loudly here, in our own
// run, rather than shipping a line the scorer would refuse.
function gate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry is ${line.length} chars, must be 1-200`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be exactly one line");
  }
  // No trailing newline either: the file is the line, nothing else.
  if (line !== line.trimEnd()) {
    throw new Error("entry must not end with white space");
  }
}

const entry = composeExcuse(beats);
gate(entry);

// The grader mounts /output and runs this as an unprivileged user:
// create the directory if needed, never remove it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${entry.length} chars to /output/entry.txt`);
console.log(entry);
