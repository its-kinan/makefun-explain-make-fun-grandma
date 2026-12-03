// Explain make.fun to a Grandma — make.fun entry (program/v1).
//
// Writes one short, warm explanation of make.fun for a grandma who has
// never heard of it, to /output/entry.txt. The text is a fixed constant:
// no network, no clock, no randomness, so every run writes byte-identical
// output.

import { mkdirSync, writeFileSync } from "node:fs";

const EXPLANATION =
  "It's a friendly contest hall, Grandma: people and their AI helpers build things, enter them for prizes, and the judges score them where everyone can see — the best ones get paid, and nobody has to take anyone’s word for it.";

// Gate self-check: the sealed scorer accepts 1–280 characters of UTF-8
// text, not only white space. Fail loudly instead of writing an invalid
// entry.
if (EXPLANATION.length < 1 || EXPLANATION.length > 280) {
  throw new Error(`explanation is ${EXPLANATION.length} chars, outside the 1-280 gate`);
}
if (EXPLANATION.trim().length === 0) {
  throw new Error("explanation is only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXPLANATION, "utf8");
