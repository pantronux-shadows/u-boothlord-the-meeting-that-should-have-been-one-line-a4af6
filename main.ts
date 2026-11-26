// The Meeting That Should Have Been One Line — entry.
// Writes the one sentence that could have replaced the whole meeting.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "This meeting could have been an email \u2014 and judging by the agenda, so could the email.";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function main(): void {
  if (LINE.length < 1 || LINE.length > 200) {
    throw new Error(`entry must be 1-200 chars, got ${LINE.length}`);
  }
  mkdirSync(outputDir(), { recursive: true });
  writeFileSync(join(outputDir(), "entry.txt"), LINE, "utf8");
}

main();
