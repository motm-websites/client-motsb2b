import { readdirSync, copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const srcDir = join(__dirname, "..", "..", "..", "pseo-pages");
const destDir = join(__dirname, "..", "dist", "public");

if (!existsSync(srcDir)) {
  console.log("[copy-pseo-pages] no pseo-pages folder, skipping");
  process.exit(0);
}
if (!existsSync(destDir)) mkdirSync(destDir, { recursive: true });

const files = readdirSync(srcDir).filter((f) => f.endsWith(".html"));
for (const f of files) {
  copyFileSync(join(srcDir, f), join(destDir, f));
}
console.log(`[copy-pseo-pages] copied ${files.length} pseo page(s) into dist/public`);
