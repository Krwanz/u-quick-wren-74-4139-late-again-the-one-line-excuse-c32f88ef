import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse for arriving late: a single sentence, 1-140 characters.
const EXCUSE =
  "My neighbour's parrot learned the sound of my alarm and has been cancelling it all week.";

// Guard the gate: the entry must be 1-140 non-whitespace characters.
if (EXCUSE.length < 1 || EXCUSE.length > 140 || EXCUSE.trim().length === 0) {
  throw new Error(`Excuse fails the gate at ${EXCUSE.length} characters.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
