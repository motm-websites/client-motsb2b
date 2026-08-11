/**
 * Image registry for MOTSB2B site.
 * Each entry defines the intended asset path and a themed CSS-gradient
 * fallback panel used until the real file is present.
 *
 * The `gradient` values are [from, to] CSS colour stops.
 * The `accent` is the tint used for the overlay label/icon.
 *
 * This registry is load-bearing for the automated content pipeline —
 * do not restructure into a different shape.
 */

export type ImageEntry = {
  id: string;
  /** Intended file path (relative to /public). Fallback panel renders until this exists. */
  path: string;
  alt: string;
  /** CSS linear-gradient stops for the fallback panel [from, to] */
  gradient: [string, string];
  /** Optional short label shown in the fallback panel */
  label?: string;
};

export const images: Record<string, ImageEntry> = {
  // ── Blog / Insights ──────────────────────────────────────────────────────

  "post-referral-pipelines": {
    id: "post-referral-pipelines",
    path: "/assets/images/post-referral-pipelines.jpg",
    alt: "Industrial pipeline systems — referral dependency in B2B sales",
    gradient: ["#0B1622", "#152033"],
    label: "PIPELINE",
  },

  "post-icp-problem": {
    id: "post-icp-problem",
    path: "/assets/images/post-icp-problem.jpg",
    alt: "Target customer identification — ICP strategy for industrial sales",
    gradient: ["#0D1A17", "#132A22"],
    label: "STRATEGY",
  },

  "post-sales-team-structure": {
    id: "post-sales-team-structure",
    path: "/assets/images/post-sales-team-structure.jpg",
    alt: "B2B sales team structure for engineering companies",
    gradient: ["#160D1F", "#221330"],
    label: "SALES ORG",
  },

  // ── Hero ─────────────────────────────────────────────────────────────────

  "hero-main": {
    id: "hero-main",
    path: "/assets/images/hero-main.jpg",
    alt: "Industrial B2B pipeline — MOTSB2B growth execution",
    gradient: ["#050B16", "#0C1827"],
    label: "GROWTH",
  },

  // ── Case study cards ──────────────────────────────────────────────────────

  "case-epc": {
    id: "case-epc",
    path: "/assets/images/case-epc.jpg",
    alt: "EPC and environmental services — effluent treatment plant project",
    gradient: ["#0A1A10", "#122A18"],
    label: "EPC",
  },

  "case-precision-mfg": {
    id: "case-precision-mfg",
    path: "/assets/images/case-precision-mfg.jpg",
    alt: "Precision component manufacturing — OEM supply chain",
    gradient: ["#0F1520", "#1A2030"],
    label: "MFG",
  },

  "case-automation": {
    id: "case-automation",
    path: "/assets/images/case-automation.jpg",
    alt: "Industrial automation — enterprise ABM engagement",
    gradient: ["#0D0A1C", "#18122C"],
    label: "ABM",
  },

  "case-belts": {
    id: "case-belts",
    path: "/assets/images/case-belts.jpg",
    alt: "Industrial belt manufacturing — international export expansion",
    gradient: ["#1A0E08", "#2A1A10"],
    label: "EXPORT",
  },

  "case-steel": {
    id: "case-steel",
    path: "/assets/images/case-steel.jpg",
    alt: "Steel and alloy trading — MSME sales transformation",
    gradient: ["#161010", "#261A1A"],
    label: "TRADING",
  },
};
