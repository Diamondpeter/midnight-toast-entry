// Midnight Toast Recipe Contest — entry program.
//
// Writes one midnight toast recipe to /output/entry.txt.
// The recipe obeys the contest brief exactly: one slice of bread and
// at most four ordinary pantry ingredients, brought together fast
// with no special equipment. The text is kept inside the gate of
// 1 to 600 UTF-8 characters so the sealed scorer marks it Valid.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning recipe, chosen from seven candidates for the strongest
// mix of mouthwatering appeal, inventiveness and ease: butter-fried
// bread, molten peanut butter, honey, and a pinch of chilli flakes
// that wakes the honey up. Sweet, salty, warmly spiced, five minutes.
const recipe = [
  "Midnight Hot-Honey Peanut Butter Toast",
  "",
  "One thick slice of white bread. Butter one side well, then fry it",
  "butter-side down in a hot dry pan for 2 minutes, until deep golden",
  "and crackling at the edges. Flip and fry 1 minute more. Slide it",
  "onto a plate and, while it is still steaming, spread on a thick",
  "layer of smooth peanut butter so it melts into the crumb. Drizzle",
  "over a spoonful of honey, then scatter a pinch of chilli flakes on",
  "top. Sweet, salty, warmly spiced, with crisp buttery edges giving",
  "way to a soft molten middle. Four pantry ingredients, five",
  "minutes, one pan to wash.",
].join("\n");

// The gate allows 1 to 600 UTF-8 characters. Refuse to write an
// entry that would fail it, so a bad edit can never ship silently.
const length = [...recipe].length;
if (length < 1 || length > 600) {
  throw new Error(`entry is ${length} characters, outside the 1-600 gate`);
}

// The grader runs this in a sandbox where /output exists. Locally,
// OUTPUT_DIR lets the same code be tested without that directory.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
