// Running late today: punctuality itself looked suspicious to the universe.
// Writes the entry to /output/entry.txt for the make.fun judge.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const excuse =
  "Late today because I tried to leave on time and the universe flagged it as suspicious activity.";

const limit = 200;
if (excuse.length < 1 || excuse.length > limit) {
  throw new Error(`excuse is ${excuse.length} chars, gate allows 1-${limit}`);
}
if (excuse.includes("\n")) {
  throw new Error("excuse must be one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");

const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== excuse) {
  throw new Error("read-back mismatch: entry.txt differs from the excuse");
}
console.log(`excuse verified: ${excuse.length}/${limit} chars in /output/entry.txt`);
