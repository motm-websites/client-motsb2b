---
name: MOTSB2B site architecture
description: Key architectural decisions for the MOTSB2B React/Vite site — lead capture hook, logo container contract, SEO setup, and content pipeline field names
---

## Lead capture
- `src/hooks/useLeadCapture.ts` — single hook for ALL forms; POSTs to `https://studio.b2botix.ai/api/leads`
- `src/config/site.ts` — exports `PROJECT_ID = "motsb2b"` and `LEADS_ENDPOINT`; every form imports from here
- Rule: never simulate success; only transition to "success" state after a real 2xx response
- All form fields must be controlled state (not uncontrolled refs) so values survive error recovery

**Why:** Enforced by the user as a hard requirement — fake/setTimeout success is explicitly a "broken" state.

## Logo slot contract
- `src/components/BrandMark.tsx` — outer `div` is always `h-10` (40px); never changes
- When a real logo is provided: replace only the inner content with `<img src="/images/logo.svg" alt="MOTSB2B" className="h-full w-auto object-contain" />`
- Used in `Navbar.tsx` (size="default") and `Footer.tsx` (size="lg") — both use the same h-10 container

**Why:** Fixed-height container ensures the navbar height never shifts when logo is swapped in.

## SEO / react-helmet-async
- `react-helmet-async` is installed; `HelmetProvider` wraps the entire app in `App.tsx`
- `src/components/SEO.tsx` — accepts title, description, canonical (path only), ogImage, type, article, jsonLd
- Organization + LocalBusiness JSON-LD is included on every page via `ORG_JSONLD` in SEO.tsx
- InsightsPostPage adds Article schema + FAQPage schema per post (data is in-file in InsightsPostPage.tsx)
- `public/robots.txt` explicitly allows GPTBot, Google-Extended, PerplexityBot, anthropic-ai, ClaudeBot
- `public/sitemap.xml` lists all 10 routes including 3 blog post slugs

## Image system
- `src/data/images.ts` — 29 ImageEntry records; drop files in `public/images/` to activate
- `image-manifest.json` (project root) — 29 generation prompts matched by id to images.ts paths
- `src/components/ImagePanel.tsx` — renders themed gradient fallback; never a broken box

## Content pipeline — load-bearing field names
Posts array in `Insights.tsx` exports `posts` with these required field names:
`slug`, `title`, `excerpt`, `date`, `category`, `readTime`
**Do NOT rename these** — detected by automated content-publishing pipeline.

## InsightsPostPage article structure
- Each article has: `slug`, `title`, `description` (≤160 chars, for meta), `category`, `readTime`, `date`, `image`, `lead`, `sections[]`, `faq[]`
- `description` field was added — used for SEO meta and Article schema
- 3 current slugs: `why-referral-only-pipelines-are-a-silent-liability`, `the-icp-problem-in-industrial-sales`, `how-to-structure-a-b2b-sales-team-for-an-engineering-company`
