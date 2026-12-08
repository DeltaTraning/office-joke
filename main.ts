// The One-Sentence Office Joke-Off
// Writes one original one-sentence office-life joke to /output/entry.txt.
// Stdlib only, no network, no secrets, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "When my boss said bring your whole self to work, I showed up with my laundry, my unpaid bills, and the argument I am still having with my landlord.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
