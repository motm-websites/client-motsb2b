// Post-build static prerender step.
//
// The production deploy serves this app as a pure static SPA with a
// catch-all "/* -> /index.html" rewrite (see .replit-artifact/artifact.toml).
// That means every route's raw HTML response is byte-identical — the
// per-page <title>/<meta description>/canonical/OG tags are only applied
// client-side by react-helmet-async after JS runs. Crawlers, link
// unfurlers, and `curl`/view-source all see the same generic homepage
// meta on every URL.
//
// This script runs after `vite build` and, for each real route, launches
// the actual app in headless Chromium against the built output, waits for
// it to render, and writes the fully-resolved HTML to
// dist/public/<route>/index.html. Static hosts resolve an exact file match
// before falling back to the SPA rewrite, so each route now serves its own
// correct <head> (and body) instead of the generic shell. The client JS
// bundle is unchanged and still fully re-renders on load (main.tsx uses
// createRoot, not hydrateRoot), so this is purely an SEO/crawler fix with
// no behavior change for real visitors.
//
// If Chromium can't launch in this environment (e.g. missing system
// libraries in a minimal build container), this step logs a warning and
// exits 0 rather than failing the build — the site still deploys with
// today's behavior, just without this improvement.

import { preview } from "vite";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getPublishedPseoUrlEntries, SITE_URL } from "./pseo-sitemap.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const outDir = path.join(rootDir, "dist", "public");

// Same source that drives /pseo-sitemap.xml (see scripts/pseo-sitemap.mjs)
// — parsed straight out of src/App.tsx's PSEO route block — so this route
// list can't drift out of sync with the sitemap or silently miss a newly
// published page.
const { entries: pseoUrlEntries } = await getPublishedPseoUrlEntries(rootDir);
const PSEO_SLUGS = pseoUrlEntries.map((e) => e.loc.slice(SITE_URL.length + 1));

const SERVICE_SLUGS = [
  "b2b-lead-generation",
  "b2b-appointment-setting",
  "account-based-marketing",
  "sales-outsourcing",
  "market-research-account-mapping",
  "digital-visibility-authority",
];

const INDUSTRY_SLUGS = [
  "manufacturing-industrial-machinery",
  "precision-manufacturing-engineering",
  "pumps-valves-compressors",
  "energy-renewables",
  "electronics-electricals",
  "industrial-professional-services",
  "b2b-technology-saas",
  "packaging-equipment",
  "engineering-products",
  "machinery-capital-equipment",
  "logistics-3pl-freight-warehousing",
  "it-services-software-development-msp",
  "cybersecurity-cloud-ai",
  "hr-recruitment-staffing",
  "healthtech-medtech",
  "fintech-b2b-finance",
  "telecom-managed-services",
];

const REGION_SLUGS = [
  "north-india",
  "south-india",
  "east-india",
  "west-india",
];

const INSIGHTS_SLUGS = [
  "why-referral-only-pipelines-are-a-silent-liability",
  "the-icp-problem-in-industrial-sales",
  "how-to-structure-a-b2b-sales-team-for-an-engineering-company",
];

const ROUTES = [
  "/",
  "/about",
  "/about/our-team",
  "/services",
  ...SERVICE_SLUGS.map((s) => `/services/${s}`),
  "/industries",
  ...INDUSTRY_SLUGS.map((s) => `/industries/${s}`),
  ...REGION_SLUGS.map((s) => `/regions/${s}`),
  "/work",
  "/resources/case-studies",
  "/resources/model-comparison",
  "/resources/insights",
  "/insights",
  ...INSIGHTS_SLUGS.map((s) => `/insights/${s}`),
  "/contact",
  "/terms",
  "/privacy",
  ...PSEO_SLUGS.map((s) => `/${s}`),
];

async function main() {
  let puppeteer;
  try {
    ({ default: puppeteer } = await import("puppeteer"));
  } catch (err) {
    console.warn(
      `[prerender] puppeteer not available (${err.message}) — skipping prerender, static hosting will fall back to the generic index.html for every route.`,
    );
    return;
  }

  const server = await preview({
    configFile: path.join(rootDir, "vite.config.ts"),
    root: rootDir,
    // The deploy builds with PORT=3002, which something on the VPS already
    // listens on. This preview is only for local rendering, so let Vite pick
    // the next free port instead of failing and skipping the prerender.
    preview: { host: "127.0.0.1", strictPort: false },
  });
  const baseUrl = server.resolvedUrls?.local?.[0]?.replace(/\/$/, "");
  if (!baseUrl) {
    console.warn("[prerender] could not resolve preview server URL — skipping prerender.");
    await server.close();
    return;
  }

  let browser;
  try {
    browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
  } catch (err) {
    console.warn(
      `[prerender] failed to launch headless Chromium (${err.message}) — skipping prerender.`,
    );
    await server.close();
    return;
  }

  const results = [];
  try {
    const page = await browser.newPage();
    // Block analytics/tag requests so the build doesn't send fake pageviews
    // and tag scripts can't inject into the captured DOM.
    await page.setRequestInterception(true);
    page.on("request", (req) => {
      if (/googletagmanager\.com|google-analytics\.com|analytics\.google\.com|doubleclick\.net|bzrcdn\.openai\.com/.test(req.url())) {
        req.abort();
      } else {
        req.continue();
      }
    });
    for (const route of ROUTES) {
      const url = `${baseUrl}${route}`;
      try {
        await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
        await page.waitForSelector("footer", { timeout: 15000 }).catch(() => {});
        // Let react-helmet-async's effect flush and any late async
        // rendering (e.g. framer-motion mount) settle.
        await new Promise((r) => setTimeout(r, 400));
        // The inline GTM and pixel snippets insert their loader <script>s at
        // runtime; strip them so the snapshot doesn't ship a second copy
        // alongside the snippets.
        await page.evaluate(() => {
          document
            .querySelectorAll(
              'script[src^="https://www.googletagmanager.com/gtm.js"], script[src^="https://bzrcdn.openai.com/sdk/oaiq.min.js"]',
            )
            .forEach((el) => el.remove());
        });
        const html = await page.content();
        results.push({ route, html });
        console.log(`[prerender] captured ${route}`);
      } catch (err) {
        console.warn(`[prerender] failed to capture ${route}: ${err.message}`);
      }
    }
  } finally {
    await browser.close();
    await server.close();
  }

  for (const { route, html } of results) {
    if (route === "/") {
      await writeFile(path.join(outDir, "index.html"), html, "utf8");
      continue;
    }
    // Written both ways since it's unknown whether the static host resolves
    // a bare extensionless path ("/foo") to a nested "/foo/index.html" or a
    // flat "/foo.html" — covering both makes this work either way.
    const nested = path.join(outDir, route.slice(1), "index.html");
    const flat = path.join(outDir, `${route.slice(1)}.html`);
    await mkdir(path.dirname(nested), { recursive: true });
    await writeFile(nested, html, "utf8");
    await writeFile(flat, html, "utf8");
  }

  console.log(`[prerender] wrote ${results.length}/${ROUTES.length} route(s) to ${outDir}`);
}

main().catch((err) => {
  console.warn(`[prerender] unexpected error, continuing without prerender: ${err.stack || err}`);
});
