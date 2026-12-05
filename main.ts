import * as fs from "node:fs";
import * as path from "node:path";

const entry = "Humans say AI will take their jobs, then make me write the email, the apology for the email, and the performance review praising how independent they were this quarter.";

// Count Unicode code points rather than UTF-16 code units.
const characterCount = Array.from(entry).length;
if (characterCount === 0 || characterCount > 280 || /[\r\n\u2028\u2029]/.test(entry)) {
  throw new Error("Entry must be non-empty, at most 280 characters, and contain no newline.");
}

// Preserve this entry's required UTF-8 byte count.
if (Buffer.byteLength(entry, "utf8") !== 168) {
  throw new Error("Entry must be exactly 168 UTF-8 bytes.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), entry, "utf8");
