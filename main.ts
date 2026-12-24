import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Scatter grated Parmesan in a hot nonstick pan, crack one egg onto it, and cook until the cheese crisps into a salty skirt beneath a jammy yolk.";

if (line.includes("\n") || line.includes("\r") || line.length > 179) {
  console.error(`Invalid entry: expected one line of at most 179 characters, got ${line.length}.`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
