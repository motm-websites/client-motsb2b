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

## Home page design system (locked)
- `src/index.css` — `.card-premium` class handles ALL white-card hover: lift (translateY **-8px**) + layered shadow + **box-shadow ring** `0 0 0 1.5px rgba(205,62,45,0.30)`. NEVER use `border-color` change on hover — it bleeds as a visible pink line on `overflow:hidden` cards. Box-shadow ring is not clipped by overflow.
- `.link-underline` in index.css — grows a 1px underline via `::after scaleX(0→1)` on hover. Use instead of `hover:underline` for in-card links.
- Stat band (near-black #0e0e0e) text-based stats must render as two stacked lines (e.g. "B2B" / "Only") — never as a single long string with non-breaking space. Single-line gradient text at `clamp(2.8rem+)` clips at 375px mobile in a 2-col grid.
- Film-grain noise overlay: `body::after` fixed pseudo-element at 2.8% opacity with `mix-blend-mode: multiply` — already in index.css.
- Button shine sweep: `.btn-primary::after` keyframe animation triggered on `:hover` — already in index.css; disable in `prefers-reduced-motion`.
- Scroll progress bar: `ScrollProgressBar` component in `Layout.tsx` using framer-motion `useScroll`+`useSpring`.
- Pipeline Telemetry panel: `PipelineTelemetry` in `Home.tsx` — desktop-only (`hidden lg:flex`), mouse parallax via `useMotionValue`/`useTransform`.

## Scroll & motion layer (Brief 3 additions)
- **Lenis smooth scroll**: initialized via `useLenis()` hook called inside `App()` in `App.tsx`; reads `(prefers-reduced-motion: reduce)` and skips if set; duration 1.15, expo-out easing. Framer Motion `useScroll` hooks automatically pick up Lenis-updated `window.scrollY`.
- **MaskedHeading**: `src/components/MaskedHeading.tsx` — word-by-word rise from clip mask (`overflow-hidden` wrapper per word, `motion.span y: 115%→0%`). Handles mixed JSX children: strings split into words, React elements (gradient spans) are atomic units. Use for ALL section `<h2>` headings except hero. Accepts `as`, `className`, `style`, `delay` props.
- **CustomCursor**: `src/components/CustomCursor.tsx` — red-orange radial glow (340px), spring physics, `hidden lg:block`, mounted in `App.tsx`. Respects `prefers-reduced-motion`.
- **ABMParallaxRow**: function component in `Home.tsx` (before Home function) — per-row `useScroll` + `useTransform` for image parallax (`±8%`) and entry scale reveal (1.12→1); hover accent line + `whileHover={{ y: -4 }}`.
- **ParallaxCardImage**: function component in `Home.tsx` (before Home function) — subtle card image parallax (`±6%`) + entry scale (1.08→1) + `group-hover:scale-[1.03]` for hover depth. Replaces raw `ImagePanel` in case study, client outcomes, and insights card images.
- All card entrance animations now include `scale: 0.96→1` alongside the existing `opacity + y` motion.

**Why:** These patterns were battle-tested across the full redesign; consistent application prevents regressions on future edits.

## InsightsPostPage article structure
- Each article has: `slug`, `title`, `description` (≤160 chars, for meta), `category`, `readTime`, `date`, `image`, `lead`, `sections[]`, `faq[]`
- `description` field was added — used for SEO meta and Article schema
- 3 current slugs: `why-referral-only-pipelines-are-a-silent-liability`, `the-icp-problem-in-industrial-sales`, `how-to-structure-a-b2b-sales-team-for-an-engineering-company`
