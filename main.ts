// The pettiest thing a program ever did: my alarm snoozed itself,
// then woke me up to tell me I was late. One job. It mutinied.
import { writeFileSync, mkdirSync } from "node:fs";
import { isAbsolute, resolve } from "node:path";

const ENTRY =
  "My alarm snoozed itself, then woke me up to tell me I was late.";

// Count characters (code points), not bytes, so the 140 limit is honest
// for any UTF-8 text.
const length = [...ENTRY].length;
if (length < 1 || length > 140) {
  throw new Error(
    "Entry must be 1-140 characters, got " + String(length),
  );
}

// Guard: refuse any raw control character in the entry itself, checked by
// code point so no escape sequences appear anywhere in this file. This also
// enforces the single-line rule: a newline inside the text would make it
// two lines, so it is rejected here rather than silently written.
for (const ch of ENTRY) {
  const n = ch.codePointAt(0) as number;
  if (n < 32 || n === 127) {
    throw new Error("Entry contains a control character");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? isAbsolute(process.env.MAKEFUN_OUTPUT_DIR)
    ? process.env.MAKEFUN_OUTPUT_DIR
    : resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(resolve(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
