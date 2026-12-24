import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Scatter finely grated Parmesan thinly in a nonstick pan over medium heat, crack one egg on top, and cook 3 minutes for a lacy-gold, salty skirt and a still-jammy yolk.";

// Bounty rules: plain text, one line, under 180 characters, no URL or
// hashtag, and exactly one egg upgraded by a single addition/trick.
const violations: string[] = [];
if (line.length === 0 || line !== line.trim()) {
  violations.push("entry must be non-empty with no leading/trailing whitespace");
}
if (line.length > 179) {
  violations.push(`entry is ${line.length} characters, over the 179-character limit`);
}
if (/[\r\n]/.test(line)) {
  violations.push("entry must be a single line");
}
if (/https?:\/\/|www\./i.test(line)) {
  violations.push("entry must not contain a URL");
}
if (/#\w/.test(line)) {
  violations.push("entry must not contain a hashtag");
}
if ((line.match(/\begg\b/gi) ?? []).length !== 1) {
  violations.push("entry must mention exactly one egg");
}

if (violations.length > 0) {
  console.error(`Invalid entry:\n- ${violations.join("\n- ")}`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
