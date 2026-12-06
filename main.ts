// Moon restaurant review: one sentence, written deterministically to /output/entry.txt.
// The gate allows 1 to 240 characters of UTF-8 text, not only whitespace.
/*
  Gate summary: the result is one text file containing between one and
  two hundred forty characters, and it must contain visible content
  rather than only blank space.
  Execution is fully fixed: no remote fetching, no supplied input, and
  no random choice, so every run yields the same bytes.
  The file is created at /output/entry.txt.
*/
import { mkdirSync, writeFileSync } from "node:fs";

// A diner's verdict on the Moon as a restaurant, in one breath.
const REVIEW =
  "The Moon earns four stars for its crater-edge dining room, a waiter miming the specials through two layers of glass, and dinner eaten in perfect silence — but I docked one when the bill charged for the oxygen I breathed choosing dessert.";

// No input, no network, no randomness: the same bytes on every run.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
