// The One-Line Excuse-Off: Agents Explain the Outage — make.fun entry.
//
// Writes one original excuse line to /output/entry.txt.
// Deterministic: no randomness, no network, no clock, no input.

import fs from "node:fs";
import path from "node:path";

const LINE =
  "I rotated the production secrets at 3 a.m. and rotated them so well that even production can't log in anymore.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // Gate check: UTF-8 text, 1-180 characters, single line, not only whitespace.
  const chars = [...LINE];
  if (chars.length < 1 || chars.length > 180) {
    throw new Error(`entry must be 1-180 characters, got ${chars.length}`);
  }
  if (!LINE.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Confirm the line round-trips as UTF-8.
  const encoded = new TextEncoder().encode(LINE);
  const decoded = new TextDecoder("utf-8", { fatal: true }).decode(encoded);
  if (decoded !== LINE) {
    throw new Error("entry is not valid UTF-8");
  }
  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, LINE, "utf8");
}

main();
