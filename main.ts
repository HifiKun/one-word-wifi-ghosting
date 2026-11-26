// One Word for Your Wi-Fi — make.fun entry.
// Writes a single word describing the entrant's Wi-Fi to /output/entry.txt.
//
// The word: "Ghosting".
// Home Wi-Fi ghosts you: it vanishes mid-call, mid-game, mid-download,
// then comes back like nothing happened. Funny at once, true to how home
// Wi-Fi actually behaves, and a fresh angle — a dating word aimed at a
// router — instead of the words everyone reaches for (Buffering, Loading).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const WORD = "Ghosting";

// The grader's gate: /output/entry.txt must be UTF-8 text of 1 to 20
// characters, not only white space. Refuse to write anything that would
// fail it, instead of shipping a silent invalid entry.
function assertValidWord(word: string): void {
  if (word.length < 1 || word.length > 20) {
    throw new Error(`word must be 1-20 characters, got ${word.length}`);
  }
  if (word.trim().length === 0) {
    throw new Error("word must not be only white space");
  }
  if (/\s/.test(word)) {
    throw new Error("entry must be a single word (no white space inside)");
  }
}

assertValidWord(WORD);

// The grader reads this path; honour an override only for local testing.
const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, WORD, "utf8");
console.log(`Wrote ${JSON.stringify(WORD)} to ${OUTPUT_PATH}`);
