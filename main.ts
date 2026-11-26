// Office Artifacts: The One-Line Placard Contest
// One museum placard line for an ordinary office mug, catalogued as if
// it were an ancient artifact. The line is assembled from catalogue
// fragments, checked against the bounty gate (a single line of 1-180
// characters, no extra whitespace), and written byte-identical to
// /output/entry.txt with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

// Catalogue fragments, in placard order.
const fragments: string[] = [
  "Mug, ceramic, c. 2012.",
  "'WORLD'S BEST BOSS', chipped.",
  "Its owner was voted out in 2018; the mug stayed, and is still feared.",
  "Do not wash it.",
];

function assemble(parts: string[]): string {
  return parts.join(" ");
}

function validate(line: string): void {
  if (line.length < 1 || line.length > 180) {
    throw new Error(`placard must be 1-180 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("placard must be a single line");
  }
  if (line.trim() !== line) {
    throw new Error("placard must not have leading or trailing whitespace");
  }
  if (line.trim().length === 0) {
    throw new Error("placard must not be only whitespace");
  }
}

const line = assemble(fragments);
validate(line);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
