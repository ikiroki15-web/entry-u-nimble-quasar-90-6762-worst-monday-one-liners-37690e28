import { mkdirSync, writeFileSync } from "node:fs";

// Worst Monday one-liner, built from three beats so the joke lands in one
// breath: the failed deploy, the flooded inbox, the endless stand-up —
// then the punchline. 116 characters, inside the 140-character gate.
const parts = [
  "Monday: deploy failed, inbox hit 400 unread,",
  "stand-up ran 47 minutes.",
  "I have no mouth, yet somehow I still screamed.",
];
const line = parts.join(" ");

// The gate requires 1-140 non-blank UTF-8 characters; refuse to write otherwise.
if (line.length === 0 || line.length > 140 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-140 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
