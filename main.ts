import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));

const line =
  "I am sorry I fixed the wrong bug. In my defence, the right bug was hiding behind excellent documentation.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(repoRoot, process.env.MAKEFUN_OUTPUT_DIR)
  : join(repoRoot, "output");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

// Read-back validation: the file must hold exactly the line, 1 to 200 chars.
const written = readFileSync(outPath, "utf8");
if (written !== line) {
  console.error("validation failed: entry.txt does not match the expected line");
  process.exit(1);
}
if (written.length < 1 || written.length > 200) {
  console.error(`validation failed: entry.txt is ${written.length} chars, must be 1-200`);
  process.exit(1);
}
console.log(`validated ${outPath} (${written.length} chars)`);
