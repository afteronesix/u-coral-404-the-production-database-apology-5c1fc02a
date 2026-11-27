// The Production Database Apology — make.fun entry (program/v1).
// Writes the chosen one-line apology to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR when set). The line must stay 1-200
// characters of UTF-8 text, so it is written with no trailing newline.
// The gate counts code points, so the length check below uses [...LINE].
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I am sorry \u2014 I deleted the production database, then filed a bug report against myself. The maintainer has not replied. The maintainer is me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${[...LINE].length} characters to entry.txt`);
