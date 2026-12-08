import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "data was already taken, so I renamed every variable data2: one consistent name, zero naming decisions left, and debugging is now a memory test.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`chars: ${line.length}`);
