// Writes the static /pseo-sitemap.xml (and any chunked siblings) into
// dist/public as part of `npm run build`, since the production deploy is a
// static host (see .replit-artifact/artifact.toml: serve = "static") with
// no server available to generate it per-request.
//
// The actual XML is built by scripts/pseo-sitemap.mjs from
// src/data/pseo-pages.json — the same module vite.config.ts uses to serve
// /pseo-sitemap.xml live under `vite dev` / `vite preview`, so there is
// exactly one implementation of "what the PSEO sitemap contains" shared by
// both dev and production.
//
// Publishing a new PSEO page never requires touching this script or any
// sitemap file directly: add an entry to pseo-pages.json (status:
// "published") and the next build picks it up automatically. Flipping an
// entry to "draft" (or removing it) drops it from the sitemap on the next
// build the same way.

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildPseoSitemapFiles } from "./pseo-sitemap.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const outDir = path.join(rootDir, "dist", "public");

async function main() {
  const { files, count, skipped } = await buildPseoSitemapFiles(rootDir);

  await mkdir(outDir, { recursive: true });
  await Promise.all(files.map((f) => writeFile(path.join(outDir, f.name), f.content, "utf8")));

  console.log(
    `[pseo-sitemap] wrote ${files.map((f) => f.name).join(", ")} — ${count} published URL(s) (${skipped} skipped as draft/noindex)`,
  );
}

main().catch((err) => {
  console.error(`[pseo-sitemap] failed to generate PSEO sitemap: ${err.stack || err}`);
  process.exitCode = 1;
});
