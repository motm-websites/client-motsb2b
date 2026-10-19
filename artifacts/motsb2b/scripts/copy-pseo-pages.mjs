import { readdirSync, readFileSync, copyFileSync, existsSync, mkdirSync } from "node:fs";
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

// Standalone pages can't know the hashed CSS name of each build, so publish
// this build's stylesheet under a stable name they link instead. Kept out of
// /assets/ so long-lived "immutable" caching on hashed assets can't pin it.
const indexHtml = readFileSync(join(destDir, "index.html"), "utf8");
const cssHref = indexHtml.match(/href="[^"]*?(assets\/index-[\w-]+\.css)"/)?.[1];
if (!cssHref) throw new Error("[copy-pseo-pages] no assets/index-*.css link in dist/public/index.html");
copyFileSync(join(destDir, cssHref), join(destDir, "pseo-site.css"));
console.log(`[copy-pseo-pages] ${cssHref} -> pseo-site.css`);
