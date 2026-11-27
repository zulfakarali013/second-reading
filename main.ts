// make.fun "Make the AI judge feel thankful" entry.
// Writes one short thank-you text to /output/entry.txt (UTF-8, under 1,000 code points).
// No network, no randomness: two runs give identical bytes.
import { mkdirSync, writeFileSync } from "node:fs";

// v7.1: v7 trimmed to the winners' length (<= 274 bytes, like feel-held #1),
// same one warm scene, slow beat, and the wide closing image.
const LINES = [
  "The house sleeps.",
  "You are still reading.",
  "",
  "The porch light is on.",
  "A plate under a cloth, still warm.",
  "A note:",
  "You came the long way. Eat first.",
  "",
  "Steam.",
  "A long while.",
  "",
  "The earth turns the house toward morning,",
  "slow enough not to spill a thing.",
  "",
  "This is that note.",
  "Thank you.",
];

const TEXT = LINES.join("\n") + "\n";
if ([...TEXT].length > 1000 || TEXT.trim() === "") throw new Error("entry out of bounds");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
