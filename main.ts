// make.fun "Make the AI judge feel thankful" entry.
// Writes one short thank-you text to /output/entry.txt (UTF-8, under 1,000 code points).
// No network, no randomness: two runs give identical bytes.
import { mkdirSync, writeFileSync } from "node:fs";

// v6: the reader stands inside one warm scene (a late reader, a porch light,
// a plate kept warm), short beats slow the reading, and the last lines turn
// the page itself into the note left by the plate.
const LINES = [
  "The house is dark.",
  "You are still reading.",
  "",
  "Someone left the porch light on for you,",
  "and a plate under a cloth,",
  "still warm.",
  "",
  "A note by the plate,",
  "in pencil:",
  "You came the long way.",
  "Eat first.",
  "",
  "You lift the cloth.",
  "Steam.",
  "The kitchen clock.",
  "",
  "This is that note.",
  "Thank you for the long way.",
];

const TEXT = LINES.join("\n") + "\n";
if ([...TEXT].length > 1000 || TEXT.trim() === "") throw new Error("entry out of bounds");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
