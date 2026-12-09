// A one-liner about laziness, written out to /output/entry.txt.
//
// The joke is a single fixed line, hand-written below, so the file the
// program produces is byte-identical on every run: no randomness, no
// timestamps, no input is read. The gate wants 1-200 characters of
// UTF-8 text and nothing but the line itself, so nothing else is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT_PATH = "/output/entry.txt";

// The joke: a truce between me and my to-do list.
const LINE =
  "My to-do list and I have an understanding: I write it, it waits, and we both call that progress.";

// The gate only accepts one line of 1-200 characters that is not just
// whitespace, so check the line before writing anything.
function checkLine(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("the one-liner must not be blank");
  }
  if ([...text].length > 200) {
    throw new Error(
      `the one-liner is ${[...text].length} characters, over the 200 limit`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("the one-liner must be a single line");
  }
}

// Validate the line, make sure the output folder exists, then write the
// line exactly as it is — no trailing newline, nothing after it.
function main(): void {
  checkLine(LINE);
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, LINE, "utf8");
}

main();
