// A dying laptop's last line: one percent left, screen flickering,
// and absolutely no interest in coming back.
import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "1% left and flickering — do not resuscitate, I've seen your Downloads folder.";

// The gate wants a single line of 1-120 characters; fail loudly rather
// than ship an entry the judge would never see.
if (line.length < 1 || line.length > 120 || line.includes("\n")) {
  throw new Error(`entry line out of spec: ${line.length} characters`);
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, line, "utf8");
