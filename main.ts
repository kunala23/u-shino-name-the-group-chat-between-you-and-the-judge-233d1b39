// Entry for "Name the Group Chat Between You and the Judge AI" (make.fun).
// Writes one funny group-chat name for the chat between the entrant and the
// judge AI to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
// Deterministic: no network, no clock, no randomness. The name is a constant
// baked into this file, so every run produces byte-identical output.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one group-chat name this entry submits. A joke that lands on the first
// read: the judge AI that scores these contests is, to the entrant, the
// teacher who grades the homework — and this chat is where the grade arrives.
const ENTRY_TEXT = "Me and the AI Who Grades My Homework";

// Resolve the output directory from the environment, never from a relative
// path: the grader sets MAKEFUN_OUTPUT_DIR, and /output is the default.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate (RULES.txt): entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space. Refuse to write anything that would
// fail it, instead of silently producing an invalid entry.
const trimmed = ENTRY_TEXT.trim();
if (trimmed.length < 1 || ENTRY_TEXT.length > 140) {
  throw new Error(
    `entry text must be 1-140 characters, got ${ENTRY_TEXT.length}`,
  );
}

mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, ENTRY_TEXT + "\n", "utf8");
// Only the entry file itself gets its mode set; the output directory is
// never chmodded, removed, or renamed.
chmodSync(entryPath, 0o644);
