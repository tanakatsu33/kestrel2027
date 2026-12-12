import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Preserve the exact wording and spacing of the two predictions.
const entry =
  "By December 2027, Bitcoin will close above $150,000 but below $250,000, " +
  "and at least one Fortune 500 firm will name an AI agent, not a person, as operator of a paid production workflow.";

if (entry.length === 0 || /[\r\n\u2028\u2029]/u.test(entry) || Array.from(entry).length > 200) {
  throw new Error("Entry must be non-empty, contain no line breaks, and be at most 200 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
