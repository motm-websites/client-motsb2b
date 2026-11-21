/**
 * MOTSB2B — Central image registry.
 *
 * Every image slot on the site is defined here.
 * - `path` is the browser URL (served from /public/images/).
 * - Dropping a real file at public/images/<filename> immediately replaces
 *   the themed fallback panel with no code changes required.
 * - The companion image-manifest.json (project root) lists the same filenames
 *   under "path": "public/images/<filename>" for the generation pipeline.
 *
 * HARD RULE — 1:1 MANIFEST RULE: every image-bearing card rendered on any
 * page must have exactly one entry here, and one entry in image-manifest.json.
 */

export type ImageEntry = {
  id: string;
  /** Browser URL — passed directly to <img src>. File lives at /public + path. */
  path: string;
  alt: string;
  /** Linear-gradient stops for the themed fallback panel [from, to] */
  gradient: [string, string];
  /** Short eyebrow label shown on the fallback panel */
  label?: string;
};

export const images: Record<string, ImageEntry> = {

  // ── Hero & OG ────────────────────────────────────────────────────────────

  "hero-poster": {
    id: "hero-poster",
    path: "/images/hero-poster.jpeg",
    alt: "MOTSB2B — B2B growth and sales execution for industrial businesses",
    gradient: ["#050B16", "#0C1827"],
    label: "GROWTH",
  },

  "og-image": {
    id: "og-image",
    path: "/images/og-image.webp",
    alt: "MOTSB2B — Build qualified B2B pipeline for industrial businesses",
    gradient: ["#050810", "#0A1220"],
    label: "MOTSB2B",
  },

  // ── Services (10) ────────────────────────────────────────────────────────

  "service-b2b-lead-gen": {
    id: "service-b2b-lead-gen",
    path: "/images/service-b2b-lead-gen.png",
    alt: "B2B lead generation — decision-maker targeting and account mapping",
    gradient: ["#0B1420", "#0F1A2B"],
    label: "LEAD GEN",
  },

  "service-appointment-setting": {
    id: "service-appointment-setting",
    path: "/images/service-appointment-setting.png",
    alt: "Appointment setting — qualified decision-maker meetings",
    gradient: ["#0D1220", "#111825"],
    label: "APPOINTMENTS",
  },

  "service-abm": {
    id: "service-abm",
    path: "/images/service-abm.png",
    alt: "Account-based marketing — named account targeting and stakeholder mapping",
    gradient: ["#0B1028", "#101630"],
    label: "ABM",
  },

  "service-demand-gen": {
    id: "service-demand-gen",
    path: "/images/service-demand-gen.png",
    alt: "Demand generation — B2B market awareness and visibility",
    gradient: ["#0A1220", "#0E1A2A"],
    label: "DEMAND GEN",
  },

  "service-sales-outsourcing": {
    id: "service-sales-outsourcing",
    path: "/images/service-sales-outsourcing.png",
    alt: "Sales outsourcing — full-cycle B2B sales execution as an embedded team",
    gradient: ["#101420", "#161C28"],
    label: "OUTSOURCING",
  },

  "service-sdr-outsourcing": {
    id: "service-sdr-outsourcing",
    path: "/images/service-sdr-outsourcing.webp",
    alt: "SDR and BDR outsourcing — outbound prospecting and pipeline development",
    gradient: ["#0C1220", "#121A28"],
    label: "SDR / BDR",
  },

  "service-inside-sales": {
    id: "service-inside-sales",
    path: "/images/service-inside-sales.webp",
    alt: "Inside sales — multi-channel outreach across calling, email and LinkedIn",
    gradient: ["#0E1022", "#141820"],
    label: "INSIDE SALES",
  },

  "service-market-research": {
    id: "service-market-research",
    path: "/images/service-market-research.png",
    alt: "Market research — account universe building and decision-maker intelligence",
    gradient: ["#0B1018", "#111820"],
    label: "RESEARCH",
  },

  "service-outbound-sales": {
    id: "service-outbound-sales",
    path: "/images/service-outbound-sales.webp",
    alt: "Outbound sales — structured multi-touch follow-up and prospecting",
    gradient: ["#0D1120", "#131A28"],
    label: "OUTBOUND",
  },

  "service-pipeline-mgmt": {
    id: "service-pipeline-mgmt",
    path: "/images/service-pipeline-mgmt.webp",
    alt: "Pipeline management — CRM tracking, dashboards and KPI accountability",
    gradient: ["#091220", "#0F1A2A"],
    label: "PIPELINE",
  },

  // ── Industries (9) ───────────────────────────────────────────────────────

  "industry-epc": {
    id: "industry-epc",
    path: "/images/industry-epc.png",
    alt: "EPC and environmental services — effluent and sewage treatment plant projects",
    gradient: ["#0A1812", "#0F2018"],
    label: "EPC",
  },

  "industry-precision-mfg": {
    id: "industry-precision-mfg",
    path: "/images/industry-precision-mfg.png",
    alt: "Precision component manufacturing — OEM supply and CNC machined parts",
    gradient: ["#101418", "#181C22"],
    label: "PRECISION",
  },

  "industry-automation": {
    id: "industry-automation",
    path: "/images/industry-automation.png",
    alt: "Industrial automation — enterprise automation systems and control",
    gradient: ["#0F0D20", "#18162A"],
    label: "AUTOMATION",
  },

  "industry-belts": {
    id: "industry-belts",
    path: "/images/industry-belts.png",
    alt: "Industrial belt manufacturing — V belts, Poly V and export markets",
    gradient: ["#1A1008", "#221608"],
    label: "BELTS",
  },

  "industry-steel": {
    id: "industry-steel",
    path: "/images/industry-steel.webp",
    alt: "Steel and alloy trading — B2B distribution and MSME supply chain",
    gradient: ["#141212", "#1E1818"],
    label: "STEEL",
  },

  "industry-engineering-products": {
    id: "industry-engineering-products",
    path: "/images/industry-engineering-products.png",
    alt: "Engineering product manufacturing — valves, pumps, fittings and components",
    gradient: ["#0C1420", "#121C2A"],
    label: "ENG. PRODUCTS",
  },

  "industry-machinery": {
    id: "industry-machinery",
    path: "/images/industry-machinery.png",
    alt: "Machinery and capital equipment — industrial production and material handling",
    gradient: ["#100E1C", "#181626"],
    label: "MACHINERY",
  },

  "industry-b2b-tech": {
    id: "industry-b2b-tech",
    path: "/images/industry-b2b-tech.png",
    alt: "B2B technology — industrial IoT, ERP and SaaS for manufacturing",
    gradient: ["#081018", "#0E1820"],
    label: "B2B TECH",
  },

  "industry-packaging": {
    id: "industry-packaging",
    path: "/images/industry-packaging.png",
    alt: "Packaging equipment manufacturing — FMCG, pharma and food packaging lines",
    gradient: ["#12160E", "#1A2014"],
    label: "PACKAGING",
  },

  "industry-professional-services": {
    id: "industry-professional-services",
    path: "/images/industry-professional-services.png",
    alt: "B2B professional services — testing, certification and industrial consulting",
    gradient: ["#101418", "#161C22"],
    label: "PROF. SERVICES",
  },

  "industry-logistics-3pl-freight-warehousing": {
    id: "industry-logistics-3pl-freight-warehousing",
    path: "/images/industry-logistics-3pl-freight-warehousing.webp",
    alt: "B2B lead generation dashboard for 3PL and freight sales — Logistics, 3PL, Freight & Warehousing — MOTSB2B",
    gradient: ["#141210", "#1E1A16"],
    label: "LOGISTICS",
  },

  "industry-it-services-software-development-msp": {
    id: "industry-it-services-software-development-msp",
    path: "/images/industry-it-services-software-development-msp.webp",
    alt: "B2B lead generation pipeline for IT services and MSP sales — IT Services, Software Development & MSP — MOTSB2B",
    gradient: ["#081018", "#0E1820"],
    label: "IT SERVICES",
  },

  "industry-cybersecurity-cloud-ai": {
    id: "industry-cybersecurity-cloud-ai",
    path: "/images/industry-cybersecurity-cloud-ai.webp",
    alt: "B2B lead generation dashboard for cybersecurity and cloud sales — Cybersecurity, Cloud & AI — MOTSB2B",
    gradient: ["#0A0E14", "#10161E"],
    label: "CYBERSECURITY",
  },

  "industry-hr-recruitment-staffing": {
    id: "industry-hr-recruitment-staffing",
    path: "/images/industry-hr-recruitment-staffing.webp",
    alt: "B2B lead generation pipeline for recruitment and staffing sales — HR, Recruitment & Staffing — MOTSB2B",
    gradient: ["#101418", "#161C22"],
    label: "HR & STAFFING",
  },

  "industry-healthtech-medtech": {
    id: "industry-healthtech-medtech",
    path: "/images/industry-healthtech-medtech.webp",
    alt: "B2B lead generation dashboard for healthtech and medtech sales — Healthtech & Medtech — MOTSB2B",
    gradient: ["#0A1414", "#101E1E"],
    label: "HEALTHTECH",
  },

  "industry-fintech-b2b-finance": {
    id: "industry-fintech-b2b-finance",
    path: "/images/industry-fintech-b2b-finance.webp",
    alt: "B2B lead generation pipeline for fintech and finance sales — Fintech & B2B Finance — MOTSB2B",
    gradient: ["#12100C", "#1C1812"],
    label: "FINTECH",
  },

  "industry-telecom-managed-services": {
    id: "industry-telecom-managed-services",
    path: "/images/industry-telecom-managed-services.webp",
    alt: "B2B lead generation dashboard for telecom and managed services sales — Telecom & Managed Services — MOTSB2B",
    gradient: ["#0C1018", "#121822"],
    label: "TELECOM",
  },

  // ── Regions (4) ──────────────────────────────────────────────────────────

  "region-north-india": {
    id: "region-north-india",
    path: "/images/region-north-india.webp",
    alt: "B2B lead generation coverage map for Delhi NCR, Punjab and Haryana — North India — MOTSB2B",
    gradient: ["#0C1018", "#141A24"],
    label: "NORTH INDIA",
  },

  "region-south-india": {
    id: "region-south-india",
    path: "/images/region-south-india.webp",
    alt: "B2B lead generation coverage map for Bengaluru, Chennai, Hyderabad and Coimbatore — South India — MOTSB2B",
    gradient: ["#0B1420", "#111C2A"],
    label: "SOUTH INDIA",
  },

  "region-east-india": {
    id: "region-east-india",
    path: "/images/region-east-india.webp",
    alt: "B2B lead generation coverage map for Kolkata, Bhubaneswar and the eastern industrial belt — East India — MOTSB2B",
    gradient: ["#101218", "#181C24"],
    label: "EAST INDIA",
  },

  "region-west-india": {
    id: "region-west-india",
    path: "/images/region-west-india.webp",
    alt: "B2B lead generation coverage map for Mumbai, Pune, Ahmedabad and Surat — West India — MOTSB2B",
    gradient: ["#141210", "#1E1A16"],
    label: "WEST INDIA",
  },

  // ── Case Studies (8) ─────────────────────────────────────────────────────

  "case-solar-epc": {
    id: "case-solar-epc",
    path: "/images/case-solar-epc.webp",
    alt: "Solar EPC case study — commercial and industrial solar pipeline built through ROI-led outreach",
    gradient: ["#1A1206", "#2A1E0C"],
    label: "SOLAR EPC",
  },

  "case-industrial-iot": {
    id: "case-industrial-iot",
    path: "/images/case-industrial-iot.webp",
    alt: "Industrial IoT case study — account-based pipeline for a demo-led, pilot-first sale",
    gradient: ["#0A1420", "#122236"],
    label: "INDUSTRIAL IOT",
  },

  "case-specialty-chemicals": {
    id: "case-specialty-chemicals",
    path: "/images/case-specialty-chemicals.webp",
    alt: "Specialty chemicals case study — export distributor network across the Middle East, Africa and South-East Asia",
    gradient: ["#140A1A", "#22122C"],
    label: "CHEMICALS EXPORT",
  },

  "case-epc": {
    id: "case-epc",
    path: "/images/case-epc.png",
    alt: "EPC & environmental services case study — pipeline development from referral dependency",
    gradient: ["#0A1A10", "#122A18"],
    label: "EPC",
  },

  "case-precision-mfg": {
    id: "case-precision-mfg",
    path: "/images/case-precision-mfg.png",
    alt: "Precision manufacturing MNC case study — OEM reach and decision-maker access",
    gradient: ["#0F1520", "#1A2030"],
    label: "MFG",
  },

  "case-automation": {
    id: "case-automation",
    path: "/images/case-automation.png",
    alt: "Industrial automation case study — enterprise ABM and C-suite engagement",
    gradient: ["#0D0A1C", "#18122C"],
    label: "ABM",
  },

  "case-belts": {
    id: "case-belts",
    path: "/images/case-belts.webp",
    alt: "Industrial belt export case study — international importer identification",
    gradient: ["#1A0E08", "#2A1A10"],
    label: "EXPORT",
  },

  "case-steel": {
    id: "case-steel",
    path: "/images/case-steel.webp",
    alt: "Steel and alloy trading case study — MSME sales transformation",
    gradient: ["#161010", "#261A1A"],
    label: "TRADING",
  },

  // ── Blog / Insights (3) ──────────────────────────────────────────────────

  "post-referral-pipelines": {
    id: "post-referral-pipelines",
    path: "/images/post-referral-pipelines.png",
    alt: "Referral pipeline dependency — B2B industrial sales strategy",
    gradient: ["#0B1622", "#152033"],
    label: "PIPELINE",
  },

  "post-icp-problem": {
    id: "post-icp-problem",
    path: "/images/post-icp-problem.png",
    alt: "ICP strategy for industrial sales — ideal customer profile",
    gradient: ["#0D1A17", "#132A22"],
    label: "STRATEGY",
  },

  "post-sales-team-structure": {
    id: "post-sales-team-structure",
    path: "/images/post-sales-team-structure.webp",
    alt: "B2B sales team structure for engineering companies",
    gradient: ["#160D1F", "#221330"],
    label: "SALES ORG",
  },

  "post-pipeline-generation-engineering": {
    id: "post-pipeline-generation-engineering",
    path: "/images/post-pipeline-generation-engineering.png",
    alt: "Pipeline generation for engineering firms — B2B growth strategy",
    gradient: ["#0B1622", "#152033"],
    label: "LANDING",
  },

  "pipeline-generation-engineering-article-hero": {
    id: "pipeline-generation-engineering-article-hero",
    path: "/images/pipeline-generation-engineering-article.png",
    alt: "Pipeline generation for engineering firms — industrial B2B growth dashboard",
    gradient: ["#0B1622", "#152033"],
    label: "LANDING",
  },

  "post-b2b-lead-generation-industrial-india": {
    id: "post-b2b-lead-generation-industrial-india",
    path: "",
    alt: "B2B lead generation for industrial companies in India",
    gradient: ["#0B1622", "#152033"],
    label: "GUIDE",
  },

  "post-b2b-sales-outsourcing-india": {
    id: "post-b2b-sales-outsourcing-india",
    path: "",
    alt: "B2B sales outsourcing India — pros, cons, and how to decide",
    gradient: ["#160D1F", "#221330"],
    label: "ARTICLE",
  },

  "post-industrial-b2b-pipeline-building": {
    id: "post-industrial-b2b-pipeline-building",
    path: "",
    alt: "Industrial B2B pipeline building",
    gradient: ["#0B1622", "#152033"],
    label: "ARTICLE",
  },

  "post-b2b-sales-strategy-manufacturing": {
    id: "post-b2b-sales-strategy-manufacturing",
    path: "",
    alt: "B2B sales strategy for manufacturing companies",
    gradient: ["#160D1F", "#221330"],
    label: "GUIDE",
  },

  "post-b2b-lead-generation-industrial-companies-india": {
    id: "post-b2b-lead-generation-industrial-companies-india",
    path: "",
    alt: "B2B lead generation for industrial companies India",
    gradient: ["#0B1622", "#152033"],
    label: "GUIDE",
  },
};
