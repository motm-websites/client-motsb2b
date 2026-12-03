import { motion } from "framer-motion";
import { Link } from "wouter";
import { TrendingDown, Target, Users, type LucideIcon } from "lucide-react";
import { ImagePanel } from "@/components/ImagePanel";
import { images, type ImageEntry } from "@/data/images";
import { SEO } from "@/components/SEO";
import { SITE_URL } from "@/config/site";
import { insightsArticleSlugs } from "@/pages/InsightsPostPage";

// ─────────────────────────────────────────────────────────────────────────────
// LOAD-BEARING: field names slug / title / excerpt / date / category /
// readTime must not be renamed — they are detected by the automated
// content-publishing pipeline. The icon and image fields are additive.
// ─────────────────────────────────────────────────────────────────────────────

type Post = {
  slug: string;
  /** Optional override for posts whose full article lives outside /insights/:slug */
  href?: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  icon: LucideIcon;
  image: ImageEntry;
};

export const posts: Post[] = [
  {
    slug: "b2b-lead-generation-services-for-green-chemical-companies-in-germany",
    title: "B2B lead generation services for green chemical companies in Germany",
    excerpt: "B2B lead generation services for green chemical companies in Germany, focused on qualified buyers, distributors, strategic accounts, and meetings.",
    date: "2026-12-03",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "market-research-and-account-mapping-services-for-agrochemical-companies",
    title: "market research and account mapping services for agrochemical companies",
    excerpt: "MOTSB2B provides market research and account mapping services for agrochemical companies, covering markets, accounts, buyers, distributors, and entry plans.",
    date: "2026-12-03",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-in-nellore",
    title: "B2B appointment setting services in Nellore",
    excerpt: "B2B appointment setting services in Nellore for industrial firms seeking qualified meetings, verified contacts, follow-ups, and clear sales handoffs.",
    date: "2026-12-03",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "digital-visibility-and-authority-support-for-industrial-businesses-in-asia-pacific",
    title: "digital visibility and authority support for industrial businesses in Asia Pacific",
    excerpt: "Build digital visibility and authority support for industrial businesses in Asia Pacific with expert content, regional relevance, and measurable search presence.",
    date: "2026-12-03",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-in-uttar-pradesh",
    title: "sales outsourcing services in Uttar Pradesh",
    excerpt: "Explore sales outsourcing services in Uttar Pradesh for industrial B2B firms, from prospecting and qualification to follow-up, CRM coordination and reporting.",
    date: "2026-12-03",
    category: "Landing",
    readTime: "5 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-in-ranchi",
    title: "B2B appointment setting services in Ranchi",
    excerpt: "Explore B2B appointment setting services in Ranchi for industrial teams, from ICP design and outreach to qualification, scheduling, and reporting.",
    date: "2026-12-02",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "digital-visibility-and-authority-support-in-sweden",
    title: "digital visibility and authority support in Sweden",
    excerpt: "Build digital visibility and authority support in Sweden with buyer research, expertise-led content, credible positioning, and discoverability planning.",
    date: "2026-12-02",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "market-research-and-account-mapping-services-for-real-estate-companies",
    title: "market research and account mapping services for real estate companies",
    excerpt: "Market research and account mapping services for real estate companies, covering target accounts, stakeholders, signals, and priorities.",
    date: "2026-12-02",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-for-testing-and-certification-companies-in-usa",
    title: "B2B lead generation services for testing and certification companies in USA",
    excerpt: "Explore B2B lead generation services for testing and certification companies in USA, focused on target accounts, buyer roles, and qualified meetings.",
    date: "2026-12-02",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-in-jharkhand",
    title: "sales outsourcing services in Jharkhand",
    excerpt: "Explore sales outsourcing services in Jharkhand for industrial B2B firms, including pipeline execution, handoffs, reporting, and when to outsource.",
    date: "2026-12-02",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "market-research-and-account-mapping-services-for-thermal-plastics-companies",
    title: "market research and account mapping services for thermal plastics companies",
    excerpt: "Market research and account mapping services for thermal plastics companies, prioritizing buyers, applications, buying centers, and territories.",
    date: "2026-11-30",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-in-assam",
    title: "sales outsourcing services in Assam",
    excerpt: "Sales outsourcing services in Assam for industrial businesses needing prospecting, follow-up, pipeline development, and sales coordination.",
    date: "2026-11-30",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-in-vasai-virar",
    title: "B2B appointment setting services in Vasai-Virar",
    excerpt: "B2B appointment setting services in Vasai-Virar for industrial firms, covering prospecting, qualification, and sales-ready decision-maker meetings.",
    date: "2026-11-30",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "digital-visibility-and-authority-support-in-switzerland",
    title: "digital visibility and authority support in Switzerland",
    excerpt: "Explore digital visibility and authority support in Switzerland for B2B industrial firms, from credible content to expert signals and discoverability.",
    date: "2026-11-30",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-in-rajasthan",
    title: "sales outsourcing services in Rajasthan",
    excerpt: "Explore sales outsourcing services in Rajasthan for industrial B2B firms, from prospecting and qualification to follow-up and pipeline handoffs.",
    date: "2026-11-27",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "digital-visibility-and-authority-support-in-turkey",
    title: "digital visibility and authority support in Turkey",
    excerpt: "Digital visibility and authority support in Turkey for industrial B2B firms seeking stronger search presence, expert credibility, and buyer trust.",
    date: "2026-11-27",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "market-research-and-account-mapping-services-for-iron-ore-companies",
    title: "market research and account mapping services for iron ore companies",
    excerpt: "Explore market research and account mapping services for iron ore companies to prioritize buyers, map stakeholders, and focus commercial outreach.",
    date: "2026-11-27",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-for-manufacturing-companies-in-australia",
    title: "B2B lead generation services for manufacturing companies in Australia",
    excerpt: "Explore B2B lead generation services for manufacturing companies in Australia, from account selection and outreach to qualification and reporting.",
    date: "2026-11-27",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-in-udaipur",
    title: "B2B appointment setting services in Udaipur",
    excerpt: "B2B appointment setting services in Udaipur for industrial firms seeking qualified meetings with relevant decision-makers and clear sales handoffs.",
    date: "2026-11-27",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "digital-visibility-and-authority-support-in-sharjah",
    title: "digital visibility and authority support in Sharjah",
    excerpt: "Digital visibility and authority support in Sharjah for B2B firms, covering search presence, expert content, and online trust for buyer research.",
    date: "2026-11-26",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "market-research-and-account-mapping-services-for-packaging-companies",
    title: "market research and account mapping services for packaging companies",
    excerpt: "Market research and account mapping services for packaging companies, covering segments, competitors, buying teams, and priority sales accounts.",
    date: "2026-11-26",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-for-industrial-companies-in-germany",
    title: "B2B lead generation services for industrial companies in Germany",
    excerpt: "Learn how B2B lead generation services for industrial companies in Germany identify target accounts, qualify buyers, and create sales-ready meetings.",
    date: "2026-11-26",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-in-raipur",
    title: "B2B appointment setting services in Raipur",
    excerpt: "B2B appointment setting services in Raipur for industrial teams, covering qualification, follow-up, calendar coordination, and sales handoffs.",
    date: "2026-11-26",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "industrial-sales-outsourcing-services-in-chhattisgarh",
    title: "industrial sales outsourcing services in Chhattisgarh",
    excerpt: "Explore industrial sales outsourcing services in Chhattisgarh for prospecting, lead qualification, sales execution, and provider evaluation.",
    date: "2026-11-26",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "digital-visibility-and-authority-support-in-indonesia",
    title: "digital visibility and authority support in Indonesia",
    excerpt: "Build digital visibility and authority support in Indonesia with stronger search presence, topical credibility, and measurable B2B discoverability.",
    date: "2026-11-25",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-for-staffing-companies-in-usa",
    title: "B2B lead generation services for staffing companies in USA",
    excerpt: "B2B lead generation services for staffing companies in USA, focused on employer accounts, job-order demand, and qualified sales conversations.",
    date: "2026-11-25",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "market-research-and-account-mapping-services-for-hydraulic-companies",
    title: "market research and account mapping services for hydraulic companies",
    excerpt: "Market research and account mapping services for hydraulic companies, covering segmentation, ICPs, account priority, and buying committees.",
    date: "2026-11-25",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-in-karnataka",
    title: "B2B appointment setting services in Karnataka",
    excerpt: "B2B appointment setting services in Karnataka for industrial businesses. Review qualification criteria, outreach workflows, and calendar handoff.",
    date: "2026-11-25",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-in-patna",
    title: "sales outsourcing services in Patna",
    excerpt: "Explore sales outsourcing services in Patna for industrial B2B teams, from prospecting and outreach to lead qualification, meetings, and reporting.",
    date: "2026-11-25",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "market-research-and-account-mapping-services-for-semiconductor-companies",
    title: "market research and account mapping services for semiconductor companies",
    excerpt: "Market research and account mapping services for semiconductor companies, covering priority accounts, buying committees, segments, and GTM opportunities.",
    date: "2026-11-19",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "digital-visibility-and-authority-support-in-bahrain",
    title: "digital visibility and authority support in Bahrain",
    excerpt: "Digital visibility and authority support in Bahrain for B2B firms, covering search presence, expert content, trust signals, and measurement.",
    date: "2026-11-19",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-in-tamil-nadu",
    title: "B2B appointment setting services in Tamil Nadu",
    excerpt: "B2B appointment setting services in Tamil Nadu for industrial teams seeking qualified decision-maker meetings, coordinated calendars, and sales handoffs.",
    date: "2026-11-19",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-in-kochi",
    title: "sales outsourcing services in Kochi",
    excerpt: "Explore sales outsourcing services in Kochi for B2B prospecting, qualification, outreach, reporting, and pipeline support.",
    date: "2026-11-19",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-for-it-companies-in-canada",
    title: "B2B lead generation services for IT companies in Canada",
    excerpt: "Explore B2B lead generation services for IT companies in Canada, including account research, qualification, outreach, and sales-ready meetings.",
    date: "2026-11-19",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-for-ball-manufacturers-in-usa",
    title: "B2B lead generation services for ball manufacturers in USA",
    excerpt: "B2B lead generation services for ball manufacturers in USA, focused on OEMs, distributors, and procurement buyers with practical qualification.",
    date: "2026-11-18",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "digital-visibility-and-authority-support-in-singapore",
    title: "digital visibility and authority support in Singapore",
    excerpt: "Digital visibility and authority support in Singapore for B2B firms building credible content, search presence, and AI search discoverability.",
    date: "2026-11-18",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "market-research-and-account-mapping-services-for-electrical-equipment-manufacturers",
    title: "market research and account mapping services for electrical equipment manufacturers",
    excerpt: "Market research and account mapping services for electrical equipment manufacturers, covering target-account scoring, buyer roles, segments, and sales priorities.",
    date: "2026-11-18",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-in-kerala",
    title: "B2B appointment setting services in Kerala",
    excerpt: "B2B appointment setting services in Kerala for industrial firms seeking qualified decision-maker meetings and clear sales handoffs.",
    date: "2026-11-18",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-in-rohtak",
    title: "sales outsourcing services in Rohtak",
    excerpt: "Explore sales outsourcing services in Rohtak for industrial businesses, including prospecting, follow-up, pipeline management, reporting, and onboarding.",
    date: "2026-11-18",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-in-indore",
    title: "sales outsourcing services in Indore",
    excerpt: "Sales outsourcing services in Indore for industrial B2B teams. Explore scope, fit, process, deliverables, and engagement evaluation.",
    date: "2026-11-17",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "digital-visibility-and-authority-support-in-gcc",
    title: "digital visibility and authority support in GCC",
    excerpt: "Digital visibility and authority support in GCC for industrial B2B teams, covering trusted company information, expertise, search presence, and next steps.",
    date: "2026-11-17",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "market-research-and-account-mapping-services-for-chemical-suppliers",
    title: "market research and account mapping services for chemical suppliers",
    excerpt: "Market research and account mapping services for chemical suppliers to identify target segments, buyers, priority accounts, and opportunities.",
    date: "2026-11-17",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-in-rajasthan",
    title: "B2B appointment setting services in Rajasthan",
    excerpt: "Explore B2B appointment setting services in Rajasthan, from account targeting and qualification to clear meeting handoffs for industrial teams.",
    date: "2026-11-17",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-for-petrochemical-companies-in-saudi-arabia",
    title: "B2B lead generation services for petrochemical companies in Saudi Arabia",
    excerpt: "B2B lead generation services for petrochemical companies in Saudi Arabia, covering account targeting, outreach, qualification, and sales meetings.",
    date: "2026-11-17",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-in-andhra-pradesh",
    title: "sales outsourcing services in Andhra Pradesh",
    excerpt: "Explore sales outsourcing services in Andhra Pradesh for industrial B2B firms, including scope, fit, execution structure, and pipeline oversight.",
    date: "2026-11-16",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "digital-visibility-and-authority-support-in-surat",
    title: "digital visibility and authority support in Surat",
    excerpt: "Digital visibility and authority support in Surat for industrial B2B firms, covering search presence, expert content, trust signals, and measurement.",
    date: "2026-11-16",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-in-amritsar",
    title: "B2B appointment setting services in Amritsar",
    excerpt: "B2B appointment setting services in Amritsar for industrial companies, with target account qualification, outreach workflows, meeting criteria, and handoff.",
    date: "2026-11-16",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "market-research-and-account-mapping-services-for-hvac-companies",
    title: "market research and account mapping services for HVAC companies",
    excerpt: "Market research and account mapping services for HVAC companies, with segmentation, account scoring, buying center maps, and sales intelligence.",
    date: "2026-11-16",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-for-iron-ore-companies",
    title: "B2B lead generation services for iron ore companies",
    excerpt: "B2B lead generation services for iron ore companies, covering target accounts, buyer roles, qualification, outreach and sales execution.",
    date: "2026-11-16",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "digital-visibility-and-authority-support-in-kharagpur",
    title: "digital visibility and authority support in Kharagpur",
    excerpt: "Digital visibility and authority support in Kharagpur for B2B firms: improve service-page clarity, technical discovery, content, and trust signals.",
    date: "2026-11-14",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-in-cuddalore",
    title: "B2B appointment setting services in Cuddalore",
    excerpt: "B2B appointment setting services in Cuddalore for industrial firms seeking qualified decision-maker meetings and structured sales handoffs.",
    date: "2026-11-14",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "account-mapping-services-for-refinery-industries",
    title: "account mapping services for refinery industries",
    excerpt: "Account mapping services for refinery industries help sellers map buying committees, site structures, stakeholder roles, and account-entry opportunities.",
    date: "2026-11-14",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-for-metallurgy-companies",
    title: "B2B lead generation services for metallurgy companies",
    excerpt: "B2B lead generation services for metallurgy companies, built to reach OEMs, EPCs and procurement teams with qualified industrial opportunities.",
    date: "2026-11-14",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-in-jalna",
    title: "sales outsourcing services in Jalna",
    excerpt: "Explore sales outsourcing services in Jalna for industrial B2B firms, including scope, reporting, service comparisons, and provider evaluation.",
    date: "2026-11-14",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "account-mapping-services-in-navi-mumbai",
    title: "account mapping services in Navi Mumbai",
    excerpt: "Account mapping services in Navi Mumbai for industrial B2B teams, covering target accounts, buying committees, stakeholder maps, and prioritization.",
    date: "2026-11-13",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-in-thane",
    title: "sales outsourcing services in Thane",
    excerpt: "Explore sales outsourcing services in Thane for industrial B2B prospecting, qualification, meetings, follow-up, reporting, and team handoffs.",
    date: "2026-11-13",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-for-automobile-companies",
    title: "B2B lead generation services for automobile companies",
    excerpt: "B2B lead generation services for automobile companies help manufacturers, suppliers, dealers, and automotive tech firms qualify buyers and partners.",
    date: "2026-11-13",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-for-polymer-industries",
    title: "B2B appointment setting services for polymer industries",
    excerpt: "B2B appointment setting services for polymer industries, built to connect polymer suppliers and processors with qualified enterprise buyers.",
    date: "2026-11-13",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "market-research-services-for-agrochemical-industries",
    title: "market research services for agrochemical industries",
    excerpt: "Market research services for agrochemical industries: define segments, size demand, assess rivals and channels, then prioritize commercial opportunities.",
    date: "2026-11-13",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-digital-visibility-services-in-nellore",
    title: "B2B digital visibility services in Nellore",
    excerpt: "B2B digital visibility services in Nellore for industrial firms seeking stronger search presence, authority content, positioning, and buyer trust.",
    date: "2026-11-12",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "market-research-services-in-madhya-pradesh",
    title: "market research services in Madhya Pradesh",
    excerpt: "Explore market research services in Madhya Pradesh for B2B firms, including market sizing, buyer research, competitor analysis and account mapping.",
    date: "2026-11-12",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-in-kerala",
    title: "sales outsourcing services in Kerala",
    excerpt: "Explore sales outsourcing services in Kerala for industrial B2B teams, including prospecting, follow-up, pipeline development, and sales support.",
    date: "2026-11-12",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-in-andhra-pradesh",
    title: "B2B lead generation services in Andhra Pradesh",
    excerpt: "B2B lead generation services in Andhra Pradesh for industrial firms, with ICP mapping, outreach, qualification, and sales-ready opportunities.",
    date: "2026-11-12",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-in-gangtok",
    title: "B2B appointment setting services in Gangtok",
    excerpt: "B2B appointment setting services in Gangtok for industrial sales teams. See how MOTSB2B qualifies decision-makers and coordinates sales-ready meetings.",
    date: "2026-11-12",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-sales-outsourcing-services-in-west-bengal",
    title: "B2B sales outsourcing services in West Bengal",
    excerpt: "Explore B2B sales outsourcing services in West Bengal for industrial firms, including outreach, follow-up, pipeline support, controls, and fit.",
    date: "2026-11-02",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "digital-visibility-and-authority-support-in-rohtak",
    title: "digital visibility and authority support in Rohtak",
    excerpt: "Explore digital visibility and authority support in Rohtak for industrial B2B firms, covering content, proof assets, search presence, and buyer trust.",
    date: "2026-11-02",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-in-tamil-nadu",
    title: "B2B lead generation services in Tamil Nadu",
    excerpt: "B2B lead generation services in Tamil Nadu for industrial firms, from account research and outreach to qualified lead delivery.",
    date: "2026-11-02",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-in-gurugram",
    title: "B2B appointment setting services in Gurugram",
    excerpt: "B2B appointment setting services in Gurugram for industrial sales teams seeking qualified decision-makers, validated interest, and booked meetings.",
    date: "2026-11-02",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-market-research-services-in-hyderabad",
    title: "B2B market research services in Hyderabad",
    excerpt: "B2B market research services in Hyderabad for industrial firms: map markets, assess competitors, define ICPs, and prioritize sales accounts.",
    date: "2026-11-02",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "account-mapping-services-in-kerala",
    title: "account mapping services in Kerala",
    excerpt: "Account mapping services in Kerala for industrial B2B teams seeking target accounts, buying groups, decision-makers, and outreach paths.",
    date: "2026-10-30",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-in-haryana",
    title: "B2B appointment setting services in Haryana",
    excerpt: "B2B appointment setting services in Haryana for industrial teams, covering qualification, outreach, scheduling, and sales handoff.",
    date: "2026-10-30",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-for-industrial-companies-in-new-zealand",
    title: "sales outsourcing services for industrial companies in New Zealand",
    excerpt: "Explore sales outsourcing services for industrial companies in New Zealand, including prospecting, pipeline development, outreach, and sales execution.",
    date: "2026-10-30",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-for-textile-companies-in-turkey",
    title: "B2B lead generation services for textile companies in Turkey",
    excerpt: "MOTSB2B provides B2B lead generation services for textile companies in Turkey, using buyer segmentation, account mapping, and qualification.",
    date: "2026-10-30",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "digital-visibility-and-authority-support-for-packaging-companies-in-australia",
    title: "digital visibility and authority support for packaging companies in Australia",
    excerpt: "Digital visibility and authority support for packaging companies in Australia, built around technical expertise, buyer trust, and B2B search visibility.",
    date: "2026-10-30",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "market-research-and-account-mapping-services-for-telecom-companies-in-canada",
    title: "market research and account mapping services for telecom companies in Canada",
    excerpt: "Market research and account mapping services for telecom companies in Canada, built to prioritize accounts, buying groups, and B2B growth opportunities.",
    date: "2026-10-29",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-for-textile-companies-in-pune",
    title: "sales outsourcing services for textile companies in Pune",
    excerpt: "Sales outsourcing services for textile companies in Pune, covering buyer targeting, lead qualification, distributor development, and B2B sales execution.",
    date: "2026-10-29",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "account-mapping-services-in-andhra-pradesh",
    title: "account mapping services in Andhra Pradesh",
    excerpt: "Account mapping services in Andhra Pradesh for industrial B2B teams, covering target accounts, buyer mapping, research, and sales planning.",
    date: "2026-10-29",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-in-telangana",
    title: "B2B appointment setting services in Telangana",
    excerpt: "B2B appointment setting services in Telangana for engineering and industrial firms. Learn how MOTSB2B qualifies, schedules, and hands off sales meetings.",
    date: "2026-10-29",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-for-automotive-companies-in-germany",
    title: "B2B lead generation services for automotive companies in Germany",
    excerpt: "B2B lead generation services for automotive companies in Germany, with account mapping, buyer qualification, and outreach for OEM and supplier opportunities.",
    date: "2026-11-30",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-for-telecom-companies-in-canada",
    title: "B2B lead generation services for telecom companies in Canada",
    excerpt: "B2B lead generation services for telecom companies in Canada, covering account selection, qualification, outreach, and buyer considerations.",
    date: "2026-10-28",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "account-mapping-services-in-gujarat",
    title: "account mapping services in Gujarat",
    excerpt: "Account mapping services in Gujarat for industrial B2B teams: identify target firms, map buying committees, prioritize accounts, and plan outreach.",
    date: "2026-10-28",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "market-research-and-account-mapping-services-for-medtech-companies-in-europe",
    title: "market research and account mapping services for medtech companies in Europe",
    excerpt: "Market research and account mapping services for medtech companies in Europe, including segmentation, buyer mapping, account prioritization, and commercial intelligence.",
    date: "2026-10-28",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-for-3pl-companies-in-uae",
    title: "B2B appointment setting services for 3PL companies in UAE",
    excerpt: "B2B appointment setting services for 3PL companies in UAE, covering target accounts, qualification, outreach and sales-ready meetings.",
    date: "2026-10-28",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-in-karnataka",
    title: "sales outsourcing services in Karnataka",
    excerpt: "Explore sales outsourcing services in Karnataka for B2B prospecting, pipeline development, sales handoff, and flexible outbound execution.",
    date: "2026-10-28",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-for-technology-companies-in-the-usa",
    title: "B2B appointment setting services for technology companies in the USA",
    excerpt: "Explore B2B appointment setting services for technology companies in the USA, from account selection to qualified demo handoffs.",
    date: "2026-10-27",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-for-staffing-companies-in-canada",
    title: "sales outsourcing services for staffing companies in Canada",
    excerpt: "Sales outsourcing services for staffing companies in Canada, covering prospecting, meeting generation, pipeline handoff, and performance review.",
    date: "2026-10-27",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-in-saudi-arabia",
    title: "B2B lead generation services in Saudi Arabia",
    excerpt: "B2B lead generation services in Saudi Arabia for industrial teams, including account research, bilingual outreach, qualification and reporting.",
    date: "2026-10-27",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "account-based-marketing-services-for-logistics-companies-in-uae",
    title: "account-based marketing services for logistics companies in UAE",
    excerpt: "Explore account-based marketing services for logistics companies in UAE, covering account selection, outreach stages, sales alignment, and measurement.",
    date: "2026-10-27",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "account-mapping-services-for-healthcare-companies-in-switzerland",
    title: "account mapping services for healthcare companies in Switzerland",
    excerpt: "Account mapping services for healthcare companies in Switzerland, covering buying committees, stakeholder relationships, target accounts, and priorities.",
    date: "2026-10-27",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-for-water-treatment-companies-in-kolkata",
    title: "sales outsourcing services for water treatment companies in Kolkata",
    excerpt: "Sales outsourcing services for water treatment companies in Kolkata, with targeted prospecting, account outreach, and pipeline support.",
    date: "2026-10-26",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "account-mapping-services-for-transportation-companies-in-visakhapatnam",
    title: "account mapping services for transportation companies in Visakhapatnam",
    excerpt: "MOTSB2B provides account mapping services for transportation companies in Visakhapatnam, mapping buyers, committees, and relationship paths.",
    date: "2026-10-26",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "account-based-marketing-services-for-geofencing-companies-in-coimbatore",
    title: "account-based marketing services for geofencing companies in Coimbatore",
    excerpt: "Account-based marketing services for geofencing companies in Coimbatore, focused on target accounts, buying committees, and qualified B2B meetings.",
    date: "2026-10-26",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "digital-visibility-and-authority-support-for-3pl-companies-in-mumbai",
    title: "digital visibility and authority support for 3PL companies in Mumbai",
    excerpt: "Digital visibility and authority support for 3PL companies in Mumbai, with a practical framework for reaching logistics decision-makers and earning trust.",
    date: "2026-10-26",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-for-steel-companies-in-hyderabad",
    title: "B2B lead generation services for steel companies in Hyderabad",
    excerpt: "MOTSB2B provides B2B lead generation services for steel companies in Hyderabad, from account mapping and outreach to qualified sales conversations.",
    date: "2026-10-26",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "account-based-marketing-services-for-capital-equipment-companies-in-chennai",
    title: "account-based marketing services for capital equipment companies in Chennai",
    excerpt: "Account-based marketing services for capital equipment companies in Chennai, focused on named accounts, buying committees, outreach, and sales coordination.",
    date: "2026-10-21",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-for-brick-manufacturers-in-pune",
    title: "B2B lead generation services for brick manufacturers in Pune",
    excerpt: "B2B lead generation services for brick manufacturers in Pune, focused on contractors, dealers, infrastructure buyers, qualification, and handoff.",
    date: "2026-10-21",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "account-mapping-services-for-cybersecurity-companies-in-noida",
    title: "account mapping services for cybersecurity companies in Noida",
    excerpt: "Account mapping services for cybersecurity companies in Noida, covering target accounts, buying groups, influence paths, and ABM outreach.",
    date: "2026-10-21",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-for-finance-companies-in-mumbai",
    title: "sales outsourcing services for finance companies in Mumbai",
    excerpt: "Explore sales outsourcing services for finance companies in Mumbai, including outreach, qualification, reporting, and B2B sales handoff.",
    date: "2026-10-21",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-for-edtech-companies-in-hyderabad",
    title: "B2B appointment setting services for edtech companies in Hyderabad",
    excerpt: "B2B appointment setting services for edtech companies in Hyderabad, with account mapping, buyer qualification, demo booking, and confirmation.",
    date: "2026-10-21",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-in-gujarat",
    title: "B2B appointment setting services in Gujarat",
    excerpt: "B2B appointment setting services in Gujarat for industrial teams seeking qualified meetings, clear sales handoffs, and target account outreach.",
    date: "2026-10-19",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-in-tamil-nadu",
    title: "sales outsourcing services in Tamil Nadu",
    excerpt: "Explore sales outsourcing services in Tamil Nadu for industrial firms needing pipeline development, account outreach, follow-up, and deal support.",
    date: "2026-10-19",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "digital-visibility-and-authority-support-for-electrical-utilities-in-pune",
    title: "digital visibility and authority support for electrical utilities in Pune",
    excerpt: "Learn how digital visibility and authority support for electrical utilities in Pune can strengthen trust, technical discovery, and stakeholder content.",
    date: "2026-10-19",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-for-apparel-manufacturers",
    title: "B2B lead generation services for apparel manufacturers",
    excerpt: "B2B lead generation services for apparel manufacturers, built to target buyers, retail partners, distributors, and institutional accounts.",
    date: "2026-10-19",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "market-research-and-account-mapping-services-for-furniture-manufacturers",
    title: "market research and account mapping services for furniture manufacturers",
    excerpt: "Market research and account mapping services for furniture manufacturers to prioritize buyers, channels, decision makers, and sales opportunities.",
    date: "2026-10-19",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-in-vidarbha",
    title: "sales outsourcing services in Vidarbha",
    excerpt: "Explore sales outsourcing services in Vidarbha for industrial B2B prospecting, follow-up, pipeline support, reporting, and meeting readiness.",
    date: "2026-10-17",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "abm-services-for-transportation-companies",
    title: "ABM services for transportation companies",
    excerpt: "ABM services for transportation companies, with account selection, buyer mapping, personalized outreach, and engagement measurement.",
    date: "2026-10-17",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-for-oil-and-gas-companies",
    title: "B2B lead generation services for oil and gas companies",
    excerpt: "B2B lead generation services for oil and gas companies, built around target accounts, technical buyer teams, qualification, and outreach.",
    date: "2026-10-17",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "digital-visibility-services-for-bpo-companies-in-pune",
    title: "digital visibility services for BPO companies in Pune",
    excerpt: "Digital visibility services for BPO companies in Pune, covering search presence, authority content, trust signals, and enterprise buyer discovery.",
    date: "2026-10-17",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-in-andhra-pradesh",
    title: "B2B appointment setting services in Andhra Pradesh",
    excerpt: "MOTSB2B delivers B2B appointment setting services in Andhra Pradesh, from buyer research and outreach to qualified sales meetings.",
    date: "2026-10-17",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-for-aerosol-manufacturers",
    title: "B2B lead generation services for aerosol manufacturers",
    excerpt: "B2B lead generation services for aerosol manufacturers seeking OEM, private label, distributor, and procurement opportunities.",
    date: "2026-10-16",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "digital-visibility-and-authority-support-for-tool-and-die-manufacturers-in-pune",
    title: "digital visibility and authority support for tool and die manufacturers in Pune",
    excerpt: "A practical framework for digital visibility and authority support for tool and die manufacturers in Pune, covering capability pages, proof and buyer research.",
    date: "2026-10-16",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-in-nagpur",
    title: "sales outsourcing services in Nagpur",
    excerpt: "Explore sales outsourcing services in Nagpur for industrial firms, including scope, handoffs, pipeline support, reporting, and fit.",
    date: "2026-10-16",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "abm-services-for-heavy-equipment-manufacturers",
    title: "ABM services for heavy equipment manufacturers",
    excerpt: "ABM services for heavy equipment manufacturers, covering account selection, buying groups, dealer networks, engagement signals, and sales follow-up.",
    date: "2026-10-16",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-in-madhya-pradesh",
    title: "B2B appointment setting services in Madhya Pradesh",
    excerpt: "B2B appointment setting services in Madhya Pradesh for industrial firms seeking qualified decision-maker meetings across India.",
    date: "2026-10-16",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "market-research-and-account-mapping-services-in-surat",
    title: "market research and account mapping services in Surat",
    excerpt: "Market research and account mapping services in Surat for B2B teams targeting priority accounts, buyer roles, competitors, and whitespace.",
    date: "2026-10-14",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-for-recycling-equipment-companies",
    title: "B2B appointment setting for recycling equipment companies",
    excerpt: "B2B appointment setting for recycling equipment companies, with qualification criteria, buyer roles, outreach workflows, and sales handoff steps.",
    date: "2026-10-14",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "digital-visibility-and-authority-support-in-nagpur",
    title: "digital visibility and authority support in Nagpur",
    excerpt: "Digital visibility and authority support in Nagpur for B2B firms seeking stronger search presence, expertise signals, and buyer trust.",
    date: "2026-10-14",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "abm-services-for-waste-management-equipment-companies",
    title: "ABM services for waste management equipment companies",
    excerpt: "ABM services for waste management equipment companies, from named-account selection and mapping to campaigns and account-level measurement.",
    date: "2026-10-14",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-for-lubrication-system-manufacturers",
    title: "B2B lead generation services for lubrication system manufacturers",
    excerpt: "Explore B2B lead generation services for lubrication system manufacturers, including buyer targeting, qualification, channels, and sales handoff.",
    date: "2026-10-14",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "digital-visibility-and-authority-services-for-laser-cutting-companies",
    title: "digital visibility and authority services for laser cutting companies",
    excerpt: "Digital visibility and authority services for laser cutting companies, built around capabilities, RFQ paths, technical proof, and buyer trust.",
    date: "2026-10-12",
    category: "Industry Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "account-based-marketing-services-in-amritsar",
    title: "account-based marketing services in Amritsar",
    excerpt: "Account-based marketing services in Amritsar for industrial B2B firms needing target account plans, buying group outreach, and sales alignment.",
    date: "2026-10-12",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-in-howrah",
    title: "B2B appointment setting services in Howrah",
    excerpt: "B2B appointment setting services in Howrah for industrial companies, from account targeting and outreach to qualification and sales handoff.",
    date: "2026-10-12",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-for-machine-builders",
    title: "sales outsourcing services for machine builders",
    excerpt: "Sales outsourcing services for machine builders, from target-account research and project qualification to technical outreach and pipeline support.",
    date: "2026-10-12",
    category: "Industry Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-in-vijayawada",
    title: "B2B lead generation services in Vijayawada",
    excerpt: "Explore B2B lead generation services in Vijayawada for industrial firms, from ICP and research to outreach, qualification, reporting, and handoff.",
    date: "2026-10-12",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "why-referral-only-pipelines-are-a-silent-liability",
    title: "Why Referral-Only Pipelines Are a Silent Liability",
    excerpt:
      "Most industrial companies do not know they have a pipeline problem until they need growth. Here is how to diagnose referral dependency before it becomes a crisis.",
    date: "2026-07-14",
    category: "Pipeline",
    readTime: "6 min",
    icon: TrendingDown,
    image: images["post-referral-pipelines"],
  },
  {
    slug: "the-icp-problem-in-industrial-sales",
    title: "The ICP Problem in Industrial Sales",
    excerpt:
      "Ideal Customer Profile is not a marketing concept. For manufacturing companies, a precise ICP is the difference between a 30% and a 70% conversion rate on proposals.",
    date: "2026-07-28",
    category: "Strategy",
    readTime: "5 min",
    icon: Target,
    image: images["post-icp-problem"],
  },
  {
    slug: "how-to-structure-a-b2b-sales-team-for-an-engineering-company",
    title: "How to Structure a B2B Sales Team for an Engineering Company",
    excerpt:
      "When to hire your first salesperson, what to pay them, and how to set targets that produce pipeline, not just activity.",
    date: "2026-08-04",
    category: "Sales Organisation",
    readTime: "8 min",
    icon: Users,
    image: images["post-sales-team-structure"],
  },
];


// The external PSEO publishing pipeline prepends every PSEO page to `posts`
// above. PSEO pages live on their own top-level routes and belong only in
// /pseo-sitemap.xml, so the Insights page lists just the posts that have a
// full article in InsightsPostPage.
const insightsPosts = posts.filter((p) => insightsArticleSlugs.has(p.slug));

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function Insights() {
  const insightsSchema = [
    {
      "@type": "Blog",
      name: "MOTSB2B Insights",
      description: "Practical thinking on B2B sales, pipeline building, and revenue operations for industrial and manufacturing businesses.",
      url: `${SITE_URL}/insights`,
      publisher: { "@type": "Organization", name: "MOTSB2B" },
      blogPost: insightsPosts.map((p) => ({
        "@type": "BlogPosting",
        headline: p.title,
        description: p.excerpt,
        datePublished: p.date,
        url: `${SITE_URL}/insights/${p.slug}`,
        author: { "@type": "Organization", name: "MOTSB2B" },
        publisher: { "@type": "Organization", name: "MOTSB2B" },
      })),
    },
  ];

  return (
    <div className="w-full">
      <SEO
        title="B2B Sales & Pipeline Insights | Strategies & Trends"
        description="Explore B2B sales, lead generation, account targeting, and pipeline insights to help businesses improve prospecting, reach decision-makers, and drive growth."
        canonical="/insights"
        jsonLd={insightsSchema}
      />
      {/* Header */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-eyebrow mb-6 block"
          >
            INSIGHTS
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="heading-1 mb-8"
          >
            Thinking on industrial B2B.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="body-text text-muted-foreground max-w-[60ch]"
          >
            Practical thinking on B2B sales, pipeline building, and revenue
            operations — written for industrial and manufacturing businesses.
          </motion.p>
        </div>
      </section>

      {/* Post grid */}
      <section className="pb-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {insightsPosts.map((post, idx) => {
              const Icon = post.icon;
              const href = post.href ?? `/insights/${post.slug}`;
              return (
                <motion.article
                  key={post.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="card-base flex flex-col group overflow-hidden"
                >
                  {/* Image */}
                  <Link href={href} className="block shrink-0">
                    <ImagePanel
                      entry={post.image}
                      aspectClass="aspect-video"
                      className="rounded-none"
                    />
                  </Link>

                  {/* Content */}
                  <div className="p-7 flex flex-col flex-1">
                    {/* Meta row */}
                    <div className="flex items-center gap-3 mb-5">
                      <span className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[rgba(205,62,45,0.10)] border border-primary/20">
                        <Icon className="w-3 h-3 text-primary" />
                        <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                          {post.category}
                        </span>
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {post.readTime} read
                      </span>
                      <span className="font-mono text-xs text-muted-foreground ml-auto">
                        {formatDate(post.date)}
                      </span>
                    </div>

                    {/* Title */}
                    <Link href={href}>
                      <h3 className="font-sans font-semibold text-xl text-foreground mb-3 leading-snug group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                    </Link>

                    {/* Excerpt */}
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">
                      {post.excerpt}
                    </p>

                    {/* Read link */}
                    <Link
                      href={href}
                      className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1.5 w-fit"
                    >
                      Read article →
                    </Link>
                  </div>
                </motion.article>
              );
            })}

          </div>
        </div>
      </section>
    </div>
  );
}
