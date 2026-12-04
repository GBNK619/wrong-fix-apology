import { writeFileSync, mkdirSync } from "node:fs";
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
console.log(`wrote ${outPath} (${line.length} chars)`);
