// One Line, Real Pain: Deploying on a Friday — make.fun competition
// Writes exactly one original funny line (under 140 characters)
// about deploying code on a Friday to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// Why this line: the pain is specific, not generic — a Friday deploy
// does not just risk a bug, it converts the whole weekend into an
// on-call shift. "Negotiating with the logs" turns the 2 a.m.
// debugging session feel like a hostage talk, and the closing twist
// ("like they owe me money") lands the joke on the last beat.
const line =
  "Deploying on Friday: my weekend plans now include a rollback and negotiating with the logs like they owe me money.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
