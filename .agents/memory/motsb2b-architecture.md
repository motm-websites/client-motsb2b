---
name: MOTSB2B site architecture
description: Key architectural decisions for the MOTSB2B React/Vite site — lead capture hook, logo slot, SEO, content pipeline field names, and homepage section structure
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
- `public/sitemap.xml` lists all core routes — UPDATE when adding new routes

## Image system
- `src/data/images.ts` — 29 ImageEntry records; drop files in `public/images/` to activate
- `image-manifest.json` (project root) — 29 generation prompts matched by id to images.ts paths
- `src/components/ImagePanel.tsx` — renders themed gradient fallback; never a broken box

## Content pipeline — load-bearing field names
Posts array in `Insights.tsx` exports `posts` with these required field names:
`slug`, `title`, `excerpt`, `date`, `category`, `readTime`
**Do NOT rename these** — detected by automated content-publishing pipeline.

## Home page design system (locked)
- `src/index.css` — `.card-premium` class handles ALL white-card hover: lift (translateY **-8px**) + layered shadow + **box-shadow ring** `0 0 0 1.5px rgba(205,62,45,0.30)`. NEVER use `border-color` change on hover — it bleeds as a visible pink line on `overflow:hidden` cards.
- `.link-underline` in index.css — grows a 1px underline via `::after scaleX(0→1)` on hover. Use instead of `hover:underline` for in-card links.
- Stat band (near-black #0e0e0e) text-based stats must render as two stacked lines — never as a single long string with non-breaking space at small sizes.
- Film-grain noise overlay: `body::after` fixed pseudo-element at 2.8% opacity — in index.css.
- Button shine sweep: `.btn-primary::after` keyframe animation on `:hover` — in index.css.

## Homepage section order (Brief 4 structure — locked)
1. HERO — rotating word animation, new copy, NO Telemetry panel. Hero max-width `max-w-[900px]` centered.
2. STAT BAND — 4 CountUp stats + IndustryMarquees on #0e0e0e
3. WHO THIS IS FOR — 5 profile cards
4. THE PROBLEM — accordion on #f7f6f4
5. SERVICES — 6 cards (B2B Lead Gen, Appointment Setting, ABM, Sales Outsourcing, Market Research, Digital Visibility)
6. EXECUTION PROCESS — ProcessTimeline with 6 steps (Understand → ICP → Prospects → Outreach → Qualify → Report)
7. INDUSTRIES — 9-tile icon grid with Lucide icons, links to /industries/:slug
8. WHY MOTSB2B — Specialist/Accountable/Embedded on #0e0e0e (KEEP UNCHANGED)
9. CASE STUDIES — 3 cards with ParallaxCardImage (KEEP UNCHANGED)
10. LATEST INSIGHTS — 2 cards (`blogPreviews.slice(0, 2)`) in 2-col grid
11. TESTIMONIALS — 4 cards on #0e0e0e, placeholder attributions only
12. FAQs — 2-col grid layout with Accordion component
13. FINAL CTA — drifting orbs + QuickContactForm (KEEP UNCHANGED)

## Sections removed in Brief 4
- PipelineTelemetry panel (hero right side) — removed, mouseX/mouseY/handleHeroMouseMove also removed
- WHAT WE DO (FeatureTabs) — replaced by SERVICES
- ABM editorial rows (ABMParallaxRow) — replaced by EXECUTION PROCESS
- Standalone PROCESS timeline — merged into EXECUTION PROCESS section
- TEAM section — removed
- CLIENT OUTCOMES (caseMetrics cards) — removed
- PIPELINE DIAGNOSIS (DiagnosisEngine) — removed

## Route architecture (Brief 4 additions)
- `/services/:slug` → `ServiceDetailPage` (inline service data keyed by slug)
- `/industries` → `IndustriesListPage` (9-tile grid, replaces old Industries page)
- `/industries/:slug` → `IndustryDetailPage` (inline industry data keyed by slug)
- `/resources/:slug` → `ResourcesPage` (handles case-studies, model-comparison; /insights redirects)
- `/about/our-team` → `AboutSubPage` (section param = "our-team")
- `/about/careers` → `AboutSubPage` (section param = "careers")
- `/terms` → `TermsPage`
- `/privacy` → `PrivacyPage`
- Sub-routes declared BEFORE parent routes in App.tsx (e.g., /about/our-team before /about)

## Navbar structure (Brief 4)
DropdownKey: `"services" | "resources" | "about" | null`
- Services dropdown: 6 specific service slugs (not generic labels)
- Resources dropdown: Case Studies, Model Comparison, Insights
- About dropdown: Our Team, Careers
- CTA text: "Get a B2B Pipeline"
- Active detection: "/" uses exact match (`location === "/"`), others use `startsWith`

## Scroll & motion layer (Brief 3 — still active)
- **Lenis smooth scroll**: `useLenis()` hook in `App.tsx`; duration 1.15, expo-out; respects `prefers-reduced-motion`
- **MaskedHeading**: `src/components/MaskedHeading.tsx` — word-by-word clip-mask reveal; use for ALL section h2 headings
- **CustomCursor**: `src/components/CustomCursor.tsx` — red-orange radial glow, spring physics, `hidden lg:block`
- **MagneticWrapper**: `src/components/MagneticWrapper.tsx` — 25% cursor-drift spring; wraps hero CTA and problem section CTA
- **ParallaxCardImage**: function component in `Home.tsx` — ±6% card image parallax + entry scale (still used in case studies and insights)
- **ABMParallaxRow** and **PipelineTelemetry**: still defined in Home.tsx as unused functions — safe to remove in a cleanup pass

## InsightsPostPage article structure
- Each article has: `slug`, `title`, `description` (≤160 chars, for meta), `category`, `readTime`, `date`, `image`, `lead`, `sections[]`, `faq[]`
- 3 current slugs: `why-referral-only-pipelines-are-a-silent-liability`, `the-icp-problem-in-industrial-sales`, `how-to-structure-a-b2b-sales-team-for-an-engineering-company`
