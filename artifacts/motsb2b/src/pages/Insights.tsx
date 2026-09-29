import { motion } from "framer-motion";
import { Link } from "wouter";
import { TrendingDown, Target, Users, type LucideIcon } from "lucide-react";
import { ImagePanel } from "@/components/ImagePanel";
import { images, type ImageEntry } from "@/data/images";
import { SEO } from "@/components/SEO";
import { SITE_URL } from "@/config/site";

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
    slug: "b2b-lead-generation-services-for-battery-manufacturers-in-gujarat",
    title: "B2B lead generation services for battery manufacturers in Gujarat",
    excerpt: "B2B lead generation services for battery manufacturers in Gujarat, focused on OEMs, industrial buyers, distributors, and qualified sales meetings.",
    date: "2026-09-29",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-for-packaging-industry-companies-in-chennai",
    title: "sales outsourcing services for packaging industry companies in Chennai",
    excerpt: "Explore sales outsourcing services for packaging industry companies in Chennai, covering prospecting, pipeline follow-up, reporting, and coordination.",
    date: "2026-09-28",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-for-precision-machining-companies-in-aurangabad",
    title: "B2B lead generation services for precision machining companies in Aurangabad",
    excerpt: "B2B lead generation services for precision machining companies in Aurangabad, focused on qualified OEM, Tier supplier, and industrial buyers.",
    date: "2026-09-28",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-for-ev-component-manufacturers-in-pune",
    title: "B2B appointment setting services for EV component manufacturers in Pune",
    excerpt: "B2B appointment setting services for EV component manufacturers in Pune, with account targeting, stakeholder outreach, qualification and handoff.",
    date: "2026-09-28",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "digital-visibility-and-authority-services-for-metal-stamping-companies-in-mysuru",
    title: "digital visibility and authority services for metal stamping companies in Mysuru",
    excerpt: "Digital visibility and authority services for metal stamping companies in Mysuru, focused on buyer research, supplier trust, content, and search presence.",
    date: "2026-09-28",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "market-research-and-account-mapping-services-for-aluminum-casting-companies-in-hyderabad",
    title: "market research and account mapping services for aluminum casting companies in Hyderabad",
    excerpt: "Market research and account mapping services for aluminum casting companies in Hyderabad, covering sectors, target accounts, and buyer stakeholders.",
    date: "2026-09-28",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-for-medtech-companies-in-maharashtra",
    title: "B2B appointment setting services for medtech companies in Maharashtra",
    excerpt: "B2B appointment setting services for medtech companies in Maharashtra with account research, qualification, and sales-ready meeting handoffs.",
    date: "2026-09-24",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-for-cybersecurity-companies-in-karnataka",
    title: "B2B lead generation services for cybersecurity companies in Karnataka",
    excerpt: "B2B lead generation services for cybersecurity companies in Karnataka: define ICPs, target security buyers, qualify prospects, and plan outbound campaigns.",
    date: "2026-09-24",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "account-based-marketing-services-for-software-development-companies-in-telangana",
    title: "account-based marketing services for software development companies in Telangana",
    excerpt: "Explore account-based marketing services for software development companies in Telangana: account selection, buyer mapping, outreach, and measurement.",
    date: "2026-09-24",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-for-cleantech-companies-in-gujarat",
    title: "sales outsourcing services for cleantech companies in Gujarat",
    excerpt: "Sales outsourcing services for cleantech companies in Gujarat, with practical scope, process, and B2B pipeline support from MOTSB2B.",
    date: "2026-09-24",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "market-research-and-account-mapping-services-for-professional-services-firms-in-hyderabad",
    title: "market research and account mapping services for professional services firms in Hyderabad",
    excerpt: "Market research and account mapping services for professional services firms in Hyderabad. Map target accounts, buying committees, and sales priorities.",
    date: "2026-09-24",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "account-based-marketing-services-for-telecom-companies-in-kolkata",
    title: "account-based marketing services for telecom companies in Kolkata",
    excerpt: "Plan account-based marketing services for telecom companies in Kolkata with account mapping, buying committee outreach, sales enablement, and measurement.",
    date: "2026-09-23",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-for-managed-service-providers-in-chennai",
    title: "B2B appointment setting services for managed service providers in Chennai",
    excerpt: "B2B appointment setting services for managed service providers in Chennai: target accounts, decision maker mapping, qualification, and sales handoff.",
    date: "2026-09-23",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-for-warehousing-companies-in-navi-mumbai",
    title: "sales outsourcing services for warehousing companies in Navi Mumbai",
    excerpt: "Sales outsourcing services for warehousing companies in Navi Mumbai, covering prospecting, qualification, follow-up, and enterprise outreach.",
    date: "2026-09-23",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "digital-visibility-and-authority-services-for-software-development-companies-in-noida",
    title: "digital visibility and authority services for software development companies in Noida",
    excerpt: "Digital visibility and authority services for software development companies in Noida, using proof assets, technical SEO, and executive content.",
    date: "2026-09-23",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-for-healthtech-companies-in-pune",
    title: "B2B lead generation services for healthtech companies in Pune",
    excerpt: "B2B lead generation services for healthtech companies in Pune, built to reach healthcare buying committees with qualified outreach.",
    date: "2026-09-23",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "market-research-and-account-mapping-services-for-staffing-companies-in-north-india",
    title: "market research and account mapping services for staffing companies in North India",
    excerpt: "Market research and account mapping services for staffing companies in North India, covering employer targets, hiring signals, buyers, and priorities.",
    date: "2026-09-22",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "account-based-marketing-services-for-professional-services-firms-in-south-india",
    title: "account based marketing services for professional services firms in South India",
    excerpt: "Learn how account based marketing services for professional services firms in South India select accounts, map buyers, and create enterprise opportunities.",
    date: "2026-09-22",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "digital-visibility-and-authority-services-for-cleantech-companies-in-north-india",
    title: "digital visibility and authority services for cleantech companies in North India",
    excerpt: "Digital visibility and authority services for cleantech companies in North India, covering credible content, technical SEO, and buyer trust.",
    date: "2026-09-22",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-for-cybersecurity-companies-in-hyderabad",
    title: "B2B appointment setting services for cybersecurity companies in Hyderabad",
    excerpt: "B2B appointment setting services for cybersecurity companies in Hyderabad, qualifying CISO and enterprise security buyer meetings.",
    date: "2026-09-22",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-for-logistics-companies-in-west-india",
    title: "B2B lead generation services for logistics companies in West India",
    excerpt: "B2B lead generation services for logistics companies in West India. MOTSB2B helps freight, 3PL, warehousing and transport providers target qualified accounts, reach decision makers and build a…",
    date: "2026-09-21",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-outsourcing-services-for-recruitment-companies-in-bengaluru",
    title: "sales outsourcing services for recruitment companies in Bengaluru",
    excerpt: "Sales outsourcing services for recruitment companies in Bengaluru, built for employer targeting, qualified meetings, and predictable hiring pipelines.",
    date: "2026-09-22",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-for-industrial-companies",
    title: "B2B appointment setting for industrial companies",
    excerpt: "Learn how B2B appointment setting for industrial companies identifies target accounts, reaches relevant decision-makers, qualifies buying intent, and hands sales-ready meetings to manufacturers…",
    date: "2026-09-17",
    category: "Guide",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "what-is-the-rule-of-7-in-b2b-sales",
    title: "what is the rule of 7 in B2B sales",
    excerpt: "Learn what the Rule of 7 in B2B sales means, why repeated buyer touchpoints matter, and how industrial sales teams can use email, LinkedIn, calls, trade events, and technical content to build…",
    date: "2026-09-29",
    category: "Article",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-services-for-forging-companies",
    title: "B2B lead generation services for forging companies",
    excerpt: "MOTSB2B provides B2B lead generation services for forging companies, helping custom forging manufacturers identify OEM buyers, qualify RFQ opportunities, and generate sales-ready meetings.",
    date: "2026-09-17",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-for-industrial-businesses-in-india",
    title: "B2B lead generation for industrial businesses in India",
    excerpt: "Build a qualified B2B lead pipeline for your industrial business in India with account targeting, buyer research, outreach, lead qualification, and sales handoff support from MOTSB2B.",
    date: "2026-09-15",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-lead-generation-for-industrial-companies",
    title: "B2B lead generation for industrial companies",
    excerpt: "Learn B2B lead generation for industrial companies in India, from ICP and account mapping to outbound outreach, qualification, sales handoff, and pipeline reviews.",
    date: "2026-09-16",
    category: "Guide",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "account-based-marketing-services-for-industrial-businesses-in-west-india",
    title: "account based marketing services for industrial businesses in West India",
    excerpt: "MOTSB2B provides account based marketing services for industrial businesses in West India, helping teams identify priority accounts, map buying committees, personalize outreach, and build…",
    date: "2026-09-11",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "industrial-marketing-and-visibility-services-for-automotive-components-companies",
    title: "industrial marketing and visibility services for automotive components companies",
    excerpt: "Industrial marketing and visibility services for automotive components companies seeking stronger discovery by OEMs, Tier 1 suppliers, distributors, and procurement teams. Build technical…",
    date: "2026-09-09",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "account-based-marketing-services-in-rajkot",
    title: "account-based marketing services in Rajkot",
    excerpt: "Explore account-based marketing services in Rajkot for industrial B2B companies. MOTSB2B helps identify target accounts, map buying committees, and support account-specific demand generation and…",
    date: "2026-09-09",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "account-based-marketing-services-for-chemical-processing-equipment-companies",
    title: "account-based marketing services for chemical processing equipment companies",
    excerpt: "Account-based marketing services for chemical processing equipment companies targeting chemical plants, EPC firms, process engineers, procurement teams, and large industrial accounts.",
    date: "2026-09-09",
    category: "Landing",
    readTime: "6 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "sales-pipeline-development-services-for-chemical-processing-equipment-companies",
    title: "sales pipeline development services for chemical processing equipment companies",
    excerpt: "Build a measurable sales pipeline for chemical processing equipment companies. MOTSB2B helps industrial suppliers prioritize target accounts, qualify technical buyers, nurture industrial projects,…",
    date: "2026-09-09",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "b2b-appointment-setting-services-for-engineering-products",
    title: "B2B appointment setting services for engineering products",
    excerpt: "Outsourced B2B appointment setting services for engineering product manufacturers, suppliers, and technical sales teams. Reach qualified technical buyers, procurement stakeholders, and target…",
    date: "2026-09-09",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "industrial-b2b-sales-strategy",
    title: "industrial B2B sales strategy",
    excerpt: "Learn how to build an industrial B2B sales strategy with target-account selection, buying committee mapping, pipeline stages, sales enablement, and execution metrics for sustainable growth.",
    date: "2026-09-09",
    category: "Guide",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "lead-generation-for-machining-companies",
    title: "lead generation for machining companies",
    excerpt: "Lead generation for machining companies that helps machine shops and contract manufacturers identify OEM buyers, qualify RFQ opportunities, execute outbound sales, and build an industrial sales…",
    date: "2026-09-09",
    category: "Landing",
    readTime: "7 min",
    icon: TrendingDown,
    image: images,
  },
  {
    slug: "industrial-b2b-pipeline-building",
    // Full pSEO article lives at its own top-level route, not /insights/:slug
    href: "/industrial-b2b-pipeline-building",
    title: "industrial B2B pipeline building",
    excerpt: "Learn what B2B pipeline building means for industrial businesses in India, why it drives predictable revenue, and how engineering and manufacturing companies can build qualified pipeline with…",
    date: "2026-08-18",
    category: "Article",
    readTime: "13 min",
    icon: TrendingDown,
    image: images["post-industrial-b2b-pipeline-building"],
  },
  {
    slug: "b2b-sales-strategy-for-manufacturing-companies",
    // Full pSEO article lives at its own top-level route, not /insights/:slug
    href: "/b2b-sales-strategy-for-manufacturing-companies",
    title: "B2B sales strategy for manufacturing companies",
    excerpt: "Discover proven B2B sales strategies built for manufacturing companies. Learn how to build qualified pipeline, close complex deals, and drive consistent revenue growth in industrial markets.",
    date: "2026-08-18",
    category: "Guide",
    readTime: "17 min",
    icon: TrendingDown,
    image: images["post-b2b-sales-strategy-manufacturing"],
  },
  {
    slug: "b2b-lead-generation-for-industrial-companies-in-india",
    // Full pSEO article lives at its own top-level route, not /insights/:slug
    href: "/b2b-lead-generation-for-industrial-companies-in-india",
    title: "B2B lead generation for industrial companies in India",
    excerpt: "Learn how Indian engineering and manufacturing companies can build a qualified B2B pipeline. Proven strategies, industry-specific tactics, and accountable execution from MOTSB2B.",
    date: "2026-08-13",
    category: "Guide",
    readTime: "17 min",
    icon: TrendingDown,
    image: images["post-b2b-lead-generation-industrial-india"],
  },
  {
    slug: "b2b-sales-outsourcing-india",
    // Full pSEO article lives at its own top-level route, not /insights/:slug
    href: "/b2b-sales-outsourcing-india",
    title: "B2B sales outsourcing India",
    excerpt: "Learn what B2B sales outsourcing means for Indian manufacturers, the real pros and cons, and how to decide if outsourced sales execution fits your business. Practical guidance from MOTSB2B.",
    date: "2026-08-13",
    category: "Article",
    readTime: "11 min",
    icon: TrendingDown,
    image: images["post-b2b-sales-outsourcing-india"],
  },
  {
    slug: "pipeline-generation-for-engineering-firms",
    // Full pSEO article lives at its own top-level route, not /insights/:slug
    href: "/pipeline-generation-for-engineering-firms",
    title: "Pipeline Generation for Engineering Firms",
    excerpt: "Struggling to build consistent B2B pipeline for your engineering business? MOTSB2B combines strategy, execution, and accountability to generate qualified pipeline for Indian engineering firms.…",
    date: "2026-08-13",
    category: "Landing",
    readTime: "15 min",
    icon: TrendingDown,
    image: images["pipeline-generation-engineering-article-hero"],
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
      blogPost: posts.map((p) => ({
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
            {posts.map((post, idx) => {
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
