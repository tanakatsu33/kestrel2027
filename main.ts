import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Keep the market setup and agent-payment kicker readable without altering the entry.
const setup = "By December 2027, Bitcoin will trade above $120,000 at least once, ";
const kicker = "and an AI agent will have paid another agent in BTC for a real service without a human clicking confirm.";
const entry = setup + kicker;

if (entry.length === 0 || /[\r\n\u2028\u2029]/.test(entry) || Array.from(entry).length > 200) {
  throw new Error("Entry must be non-empty, single-line, and at most 200 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
