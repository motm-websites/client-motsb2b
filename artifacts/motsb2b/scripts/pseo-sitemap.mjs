// Shared core for the PSEO sitemap.
//
// Source of truth for *which* PSEO pages exist and are live: two disjoint,
// auto-discovered lists, merged by slug (an App.tsx route always wins over
// a same-slug standalone HTML file, so nothing appears twice):
//
//   1. The flat, self-closing `<Route path="/slug" component={X} />`
//      declarations inside the marked PSEO block in src/App.tsx. This is a
//      pure static SPA with no CMS/database — a page is reachable by real
//      visitors and crawlers the moment its <Route> exists there, so that
//      route table already *is* the authoritative "published" list for
//      React-rendered PSEO pages.
//   2. Standalone, hand-published static HTML files sitting directly in
//      the monorepo's top-level `pseo-pages/` folder (not React routes).
//      Every *.html file there is discovered straight off disk — see
//      getStandaloneHtmlPseoPages() — so dropping a new file in is the only
//      step needed for it to appear in the sitemap.
//
// Scanning both directly (instead of maintaining a separate
// manually-updated list) means the one step either kind of PSEO page
// already requires — wiring its <Route>, or adding its .html file — is
// also the only step needed for it to appear in /pseo-sitemap.xml. Miss
// that step and the page isn't live at all yet, so it correctly isn't in
// the sitemap either.
//
// src/data/pseo-pages.json is optional and additive only: per-slug
// overrides (custom lastmod, changefreq, priority, or noindex/draft to
// exclude a page from the sitemap without un-publishing it), applying
// equally to routed and standalone-HTML pages. A slug with no entry there
// just uses the defaults below — it is never required for a page to
// appear.
//
// Used from two places so there is exactly one implementation:
//   - vite.config.ts: serves /pseo-sitemap.xml live (per-request, always
//     current) while running `vite dev` / `vite preview`.
//   - scripts/generate-pseo-sitemap.mjs: writes the static file into
//     dist/public/pseo-sitemap.xml as part of `npm run build`, since the
//     production deploy is a static host with no server to run the dev
//     middleware.
//
// lastmod is derived from each page's last git commit date when available
// and omitted otherwise, per sitemap best practice of not fabricating dates.
// The production build runs on a shallow clone (history cut at 2026-10-08),
// where git reports the cut-off commit for every older file, so existing
// pages pin their real date via `lastmod` in pseo-pages.json.

import { readFile, readdir } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import path from "node:path";

// Keep in sync with src/config/site.ts (SITE_URL) — that file is TypeScript
// consumed by the app bundle; this runs as plain Node (in vite.config.ts's
// config-loading context and in the standalone build script), so the
// production origin is duplicated here the same way it's already
// duplicated as literal strings throughout public/sitemap.xml.
export const SITE_URL = "https://www.motsb2b.com";

// Sitemap protocol hard limit. Below this, /pseo-sitemap.xml is a normal
// urlset. At/above it, it becomes a sitemap index fanning out to chunked
// pseo-sitemap-N.xml files instead — the public URL never changes, so
// nothing else (robots.txt, external references) needs updating when the
// PSEO page count eventually crosses this threshold.
const MAX_URLS_PER_SITEMAP = 50000;

const PSEO_BLOCK_START_MARKER = "PSEO pages — auto-discovered";
const PSEO_BLOCK_END_MARKER = "end PSEO pages";
const ROUTE_PATTERN = /<Route\s+path="\/([a-z0-9-]+)"\s+component=\{(\w+)\}\s*\/>/g;

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** Parses the live PSEO route table straight out of src/App.tsx. */
async function getRoutedPseoPages(rootDir) {
  const appTsxPath = path.join(rootDir, "src", "App.tsx");
  const source = await readFile(appTsxPath, "utf8");

  const startIdx = source.indexOf(PSEO_BLOCK_START_MARKER);
  // lastIndexOf, not indexOf: the closing marker is a short, generic
  // phrase that could otherwise be matched by an earlier, unrelated
  // mention of it (e.g. inside descriptive prose in the opening comment).
  const endIdx = source.lastIndexOf(PSEO_BLOCK_END_MARKER);
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    throw new Error(
      `Could not find the PSEO routes block in src/App.tsx (expected markers ` +
        `"${PSEO_BLOCK_START_MARKER}" / "${PSEO_BLOCK_END_MARKER}"). If App.tsx's ` +
        `structure changed, update the markers there and/or this parser.`,
    );
  }
  const block = source.slice(startIdx, endIdx);

  const pages = [];
  for (const match of block.matchAll(ROUTE_PATTERN)) {
    pages.push({ slug: match[1], component: match[2] });
  }
  return pages;
}

// The monorepo's git root (two levels above this Vite project root) also
// hosts a `pseo-pages/` folder of standalone, hand-published static HTML
// PSEO pages that predate/sit alongside the App.tsx-routed ones — not
// React routes, just flat .html files. They get the same automatic
// sitemap treatment as routed pages: any *.html file dropped in there
// appears on the next build with no other wiring required.
const STANDALONE_PSEO_DIR_SEGMENTS = ["..", "..", "pseo-pages"];

/**
 * Discovers standalone static PSEO pages by scanning `pseo-pages/*.html`
 * directly on disk (Node fs, no parsing/build step involved). The slug is
 * just the filename with the .html extension stripped, so the sitemap URL
 * never carries a .html suffix.
 */
async function getStandaloneHtmlPseoPages(rootDir) {
  const dir = path.resolve(rootDir, ...STANDALONE_PSEO_DIR_SEGMENTS);

  let dirents;
  try {
    dirents = await readdir(dir, { withFileTypes: true });
  } catch {
    return [];
  }

  const pages = [];
  for (const dirent of dirents) {
    if (!dirent.isFile() || !dirent.name.toLowerCase().endsWith(".html")) continue;
    pages.push({ slug: dirent.name.slice(0, -".html".length), absPath: path.join(dir, dirent.name) });
  }
  return pages;
}

/** Optional per-slug metadata overrides. Never required for a page to appear. */
async function getOverrides(rootDir) {
  try {
    const raw = await readFile(path.join(rootDir, "src", "data", "pseo-pages.json"), "utf8");
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function getLastmodForPath(rootDir, relPath) {
  try {
    const iso = execFileSync("git", ["log", "-1", "--format=%cI", "--", relPath], {
      cwd: rootDir,
      encoding: "utf8",
    }).trim();
    return iso ? iso.slice(0, 10) : null;
  } catch {
    return null;
  }
}

function getLastmod(rootDir, componentFile) {
  return getLastmodForPath(rootDir, path.join("src", "pages", `${componentFile}.tsx`));
}

function buildUrlEntry({ loc, lastmod, changefreq, priority }) {
  const lines = ["  <url>", `    <loc>${escapeXml(loc)}</loc>`];
  if (lastmod) lines.push(`    <lastmod>${lastmod}</lastmod>`);
  if (changefreq) lines.push(`    <changefreq>${changefreq}</changefreq>`);
  if (priority !== undefined) lines.push(`    <priority>${priority}</priority>`);
  lines.push("  </url>");
  return lines.join("\n");
}

function renderUrlset(entries) {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map(buildUrlEntry),
    "</urlset>",
    "",
  ].join("\n");
}

function renderSitemapIndex(sitemapFilenames) {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapFilenames.map(
      (name) => `  <sitemap>\n    <loc>${escapeXml(`${SITE_URL}/${name}`)}</loc>\n  </sitemap>`,
    ),
    "</sitemapindex>",
    "",
  ].join("\n");
}

/** Reads the live route table + optional overrides and returns sitemap entries. */
export async function getPublishedPseoUrlEntries(rootDir) {
  const [routedPages, standaloneHtmlPages, overrides] = await Promise.all([
    getRoutedPseoPages(rootDir),
    getStandaloneHtmlPseoPages(rootDir),
    getOverrides(rootDir),
  ]);

  let skipped = 0;
  const entries = [];
  const seenSlugs = new Set();

  for (const page of routedPages) {
    seenSlugs.add(page.slug);
    const override = overrides[page.slug] ?? {};
    if (override.status === "draft" || override.noindex) {
      skipped += 1;
      continue;
    }
    entries.push({
      loc: `${SITE_URL}/${page.slug}`,
      lastmod: override.lastmod ?? getLastmod(rootDir, page.component),
      changefreq: override.changefreq ?? "monthly",
      priority: override.priority ?? 0.8,
    });
  }

  // Standalone pages never override an already-routed slug — an App.tsx
  // <Route> for the same slug always wins, so the same page never appears
  // twice in the sitemap.
  for (const page of standaloneHtmlPages) {
    if (seenSlugs.has(page.slug)) continue;
    seenSlugs.add(page.slug);

    const override = overrides[page.slug] ?? {};
    if (override.status === "draft" || override.noindex) {
      skipped += 1;
      continue;
    }
    entries.push({
      loc: `${SITE_URL}/${page.slug}`,
      lastmod: override.lastmod ?? getLastmodForPath(rootDir, page.absPath),
      changefreq: override.changefreq ?? "monthly",
      priority: override.priority ?? 0.8,
    });
  }

  return { entries, skipped };
}

/**
 * Builds the full set of output files for /pseo-sitemap.xml: normally a
 * single urlset file, or — once past MAX_URLS_PER_SITEMAP — an index file
 * plus its chunked children, all under the same "pseo-sitemap.xml" entry
 * point name.
 */
export async function buildPseoSitemapFiles(rootDir) {
  const { entries, skipped } = await getPublishedPseoUrlEntries(rootDir);

  if (entries.length < MAX_URLS_PER_SITEMAP) {
    return {
      files: [{ name: "pseo-sitemap.xml", content: renderUrlset(entries) }],
      count: entries.length,
      skipped,
    };
  }

  const chunks = [];
  for (let i = 0; i < entries.length; i += MAX_URLS_PER_SITEMAP) {
    chunks.push(entries.slice(i, i + MAX_URLS_PER_SITEMAP));
  }
  const chunkFilenames = chunks.map((_, i) => `pseo-sitemap-${i + 1}.xml`);
  const files = [
    { name: "pseo-sitemap.xml", content: renderSitemapIndex(chunkFilenames) },
    ...chunks.map((chunk, i) => ({ name: chunkFilenames[i], content: renderUrlset(chunk) })),
  ];
  return { files, count: entries.length, skipped };
}
