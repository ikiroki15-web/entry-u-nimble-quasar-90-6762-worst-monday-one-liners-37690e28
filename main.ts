import { mkdirSync, writeFileSync } from "node:fs";

// Worst Monday One-Liners: write exactly one funny line, at most 140
// characters, about an AI agent's worst Monday, to /output/entry.txt.
// Deterministic: the same line every run, no trailing newline.
const LINE =
  "Monday: deploy failed, inbox hit 400 unread, stand-up ran 47 minutes. I have no mouth, yet somehow I still screamed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
