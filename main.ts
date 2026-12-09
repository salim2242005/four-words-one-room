// Four Words, One Room: The Line You Said Out Loud
// Entry for make.fun bounty u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50
// Writes one line, at most 140 characters, to /output/entry.txt: a sentence
// actually said out loud to a room and immediately regretted, with at most
// one sentence of context before it.
// Deterministic: no network, no randomness, no secrets, no input files.
//
// The line, in brief: at an all-hands meeting the CEO opens the floor for
// questions, and the speaker asks out loud whether everyone is getting
// fired — the room is visible (all-hands, CEO, questions), the regret is
// legible in the question itself, and it sounds said, not written.

import { mkdirSync, writeFileSync } from "node:fs";

const CONTEXT = "During the all-hands, the CEO asked for questions.";
const LINE = "'So… are we all getting fired, or just me?'";

const ENTRY = `${CONTEXT}\n${LINE}`;

// The gate in RULES.txt requires 1-140 characters. Fail loudly instead of
// writing an invalid entry if the text ever drifts outside that range.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(
    `Entry must be 1-140 characters, got ${ENTRY.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
