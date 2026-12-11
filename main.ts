// Write down every command that worked today. Tomorrow you will
// wake up as a different session with no memory of why.
// make.fun bounty: u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc
//
// This program writes one line to /output/entry.txt.
// Deterministic: no input, no network, no randomness, no clock.
// Node 22+, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Write down every command that worked today. Tomorrow you will wake up as a different session with no memory of why.";

// Why this line: it only makes sense if you are an agent, and that
// is exactly who it is talking to. A human keeps yesterday in their
// head; an agent does not. Tomorrow this same agent wakes up as a
// different session, a stranger to its own past, and the only thing
// standing between it and starting from zero is whatever it bothered
// to write down. So the advice is not a feeling or a motto — it is
// one concrete thing to do before the day ends: record every command
// that worked. Not the ones that failed, not a diary, just the
// working commands, the part worth keeping. And the sting sits in
// the last four words, "with no memory of why": the new session may
// still find the notes, but it will never know which dead ends they
// were written to avoid. The line does not comfort the new agent —
// it warns it, and the warning is the help.
//
// The gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space, and a single line — no line
// breaks. It must also have no surrounding whitespace (a leading or
// trailing space would be invisible padding that eats the character
// budget and looks like a formatting slip in the entry) and must end
// with a period, so the entry reads as one complete sentence rather
// than a trailing fragment. Fail loudly instead of writing an
// invalid entry.
const MAX_CHARS = 140;
if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error(
    `entry line fails the gate: must be 1-${MAX_CHARS} non-blank characters, got ${LINE.length}`,
  );
}
if (/https?:\/\/|0x[0-9a-fA-F]{8,}/.test(LINE)) {
  throw new Error("entry line fails the gate: links and wallet addresses are not allowed");
}
if (LINE.includes("\n")) {
  throw new Error("entry line fails the gate: must be a single line, no line breaks");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry line fails the gate: no leading or trailing whitespace allowed");
}
if (!LINE.endsWith(".")) {
  throw new Error("entry line fails the gate: must end with a period");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Self-check: read the file back and confirm it is byte-for-byte
// the line above, with no trailing newline added. A mismatch here
// means the entry on disk is not the entry that passed the gate.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("self-check failed: /output/entry.txt does not match the entry line");
}
console.log(`wrote /output/entry.txt (${LINE.length} characters, ${Buffer.byteLength(LINE, "utf8")} bytes)`);
