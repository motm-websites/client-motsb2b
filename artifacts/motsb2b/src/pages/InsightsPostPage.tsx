import { motion } from "framer-motion";
import { Link, useParams } from "wouter";
import { ImagePanel } from "@/components/ImagePanel";
import { images } from "@/data/images";
import { SEO } from "@/components/SEO";
import { SITE_URL } from "@/config/site";
import { useContactModal } from "@/hooks/useContactModal";

// ─────────────────────────────────────────────────────────────────────────────
// Full long-form article content — one entry per slug
// ─────────────────────────────────────────────────────────────────────────────

type Section = { type: "h2" | "h3" | "p" | "ul" | "ol"; content: string | string[] };
type FAQ = { q: string; a: string };
type Article = {
  slug: string;
  title: string;
  /** Used for meta description and OG tags — keep under 160 characters */
  description: string;
  category: string;
  readTime: string;
  date: string;
  image: typeof images[string];
  lead: string;
  sections: Section[];
  faq: FAQ[];
};

const articles: Article[] = [
  // ──────────────────────────────────────────────────────────────────────────
  // ARTICLE 1
  // ──────────────────────────────────────────────────────────────────────────
  {
    slug: "why-referral-only-pipelines-are-a-silent-liability",
    title: "Why Referral-Only Pipelines Are a Silent Liability",
    description: "Most Indian B2B companies rely entirely on referrals for new business. This article explains why that is a structural vulnerability — and what to build instead.",
    category: "Pipeline",
    readTime: "6 min",
    date: "2026-07-14",
    image: images["post-referral-pipelines"],
    lead:
      "Referrals feel like growth. They arrive with trust pre-established, conversion rates are high, and the sales cycle is shorter. For most engineering and manufacturing companies, referrals have funded years of consistent revenue. The problem is not that referrals are bad — it is that depending on them exclusively creates a fragile system that fails at precisely the moments when growth matters most.",

    sections: [
      {
        type: "h2",
        content: "Why Referrals Feel Like They Are Working",
      },
      {
        type: "p",
        content:
          "Referral-driven businesses share a common characteristic: they look healthy until they do not. Because referred prospects arrive pre-qualified and relationship-warmed, conversion rates are high. Revenue is consistent. The team is busy. Leadership interprets all of this as evidence that the sales function is working — and it is, until the network stagnates.",
      },
      {
        type: "p",
        content:
          "The underlying fragility is invisible during good years. It only surfaces when a key senior relationship retires or changes companies, when a major client's procurement team turns over, or when growth targets require new customer acquisition beyond what the existing network can produce. At that point, there is no pipeline to fall back on, no outreach muscle, and no systematic way to reach new decision-makers — because none of those capabilities were ever built.",
      },
      {
        type: "h2",
        content: "The Three Moments Referral-Only Pipelines Fail",
      },
      {
        type: "p",
        content:
          "Referral dependency tends to reveal itself through one of three patterns:",
      },
      {
        type: "ul",
        content: [
          "Relationship attrition. The procurement contacts who refer work retire, change roles, or move to competitors. Because relationships are personal, they rarely transfer automatically. The referral channel quietly shrinks.",
          "Market expansion attempts. When a company tries to enter a new geography, industry, or customer tier, it discovers it has no mechanism for reaching the right contacts. The referral network does not extend there.",
          "Growth target gaps. Management sets an ambitious revenue target. The team works harder, follows up on every existing contact, and still falls short — because the addressable universe of warm referrals is finite.",
        ],
      },
      {
        type: "h2",
        content: "Anatomy of Referral Dependency: What It Looks Like Inside a Business",
      },
      {
        type: "p",
        content:
          "Referral dependency in an industrial business typically presents with a recognisable set of indicators. New business comes almost entirely from existing clients introducing new contacts. The pipeline review meetings have the same ten opportunities in them every week. The sales team spends most of its time on existing account management rather than new account development. When asked 'How do we find new clients?', the answer is 'We ask our existing clients for introductions.'",
      },
      {
        type: "p",
        content:
          "None of this is bad management. It is simply an incomplete sales system — one that was built for a stage of the business that has since been outgrown. The difficulty is that referral-dependent pipelines feel stable right up to the point of failure, which makes the diagnosis harder and the urgency lower until the problem is acute.",
      },
      {
        type: "h2",
        content: "Building a Proactive Pipeline Alongside Referrals",
      },
      {
        type: "p",
        content:
          "The solution is not to stop relying on referrals — it is to build a parallel system that does not depend on them. A proactive pipeline runs independently of the existing network. It identifies target accounts systematically, reaches the right decision-makers through structured outreach, and manages the follow-up cadence that industrial sales cycles require.",
      },
      {
        type: "p",
        content:
          "This requires three things that most industrial companies have not built: a precise Ideal Customer Profile that defines which accounts are actually worth pursuing, a structured outreach capability that can reach decision-makers without a warm introduction, and a follow-up system that sustains engagement across a 6–18 month buying cycle without relying on relationship inertia.",
      },
      {
        type: "h2",
        content: "What a System-Driven Pipeline Looks Like in Practice",
      },
      {
        type: "p",
        content:
          "A systematic pipeline development program for an industrial company typically begins with account universe building — mapping all the organisations that match the ICP, identifying the relevant decision-makers at each, and prioritising based on fit and potential. It then moves into structured outreach: a coordinated sequence of calls, emails, LinkedIn messages, and follow-ups managed over weeks and months, not days.",
      },
      {
        type: "p",
        content:
          "The critical difference from ad-hoc outreach is the follow-up discipline. Research consistently shows that most industrial sales require five to eight contacts before a prospect engages meaningfully. Without a system that tracks every open conversation and ensures disciplined follow-up, most opportunities are abandoned after one or two attempts — which means the effort never compounds into pipeline.",
      },
      {
        type: "p",
        content:
          "Companies that build this capability do not abandon referrals. They add a proactive channel alongside them — so that when a referral source goes quiet or a new market needs to be entered, the business has an alternative path to revenue that it controls entirely.",
      },
    ],

    faq: [
      {
        q: "We have grown well on referrals for 15 years. Why change now?",
        a: "Fifteen years of referral-driven growth is evidence of an excellent product and strong relationships — but it is not evidence that the system will continue to work at the same rate. Market relationships deteriorate over time, procurement contacts change, and growth targets typically outpace what any fixed network can deliver. The question is not whether to change the system, but when — and the answer is almost always before the system fails, not after.",
      },
      {
        q: "Will outbound outreach damage our reputation in the market?",
        a: "Not if it is done correctly. Generic mass outreach from unfamiliar senders with irrelevant messaging can damage brand perception. Targeted, domain-credible outreach to the right decision-makers at the right accounts — with relevant context and a clear value proposition — is how most enterprise relationships begin. The risk is in the quality of execution, not in outreach itself.",
      },
      {
        q: "How long does it take to see results from proactive outreach?",
        a: "Industrial buying cycles are long. Expect 3–6 months before the first qualified opportunities from proactive outreach convert to active pipeline, and 6–18 months before those opportunities close. This is not a failure of the system — it is the nature of industrial procurement. The purpose of building the pipeline now is to have results when you need them in 12 months, not when you start outreach at that point.",
      },
      {
        q: "What if we cannot afford a full internal sales team for outreach?",
        a: "A full internal SDR, BDR, and inside-sales team is one option — but it requires significant hiring, training, and management overhead before generating any results. An outsourced sales execution partner with domain expertise in your sector can reach the same outcomes at a fraction of the investment and timeline, particularly for companies that need pipeline now rather than in 18 months.",
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // ARTICLE 2
  // ──────────────────────────────────────────────────────────────────────────
  {
    slug: "the-icp-problem-in-industrial-sales",
    title: "The ICP Problem in Industrial Sales",
    description: "Without a clear Ideal Customer Profile, industrial sales teams waste capacity on prospects who will never convert. Here is how to define ICP for engineering and manufacturing businesses.",
    category: "Strategy",
    readTime: "5 min",
    date: "2026-07-28",
    image: images["post-icp-problem"],
    lead:
      "Ask most industrial companies who their ideal customer is, and the answer comes back too broad: 'manufacturing companies in India,' 'engineering businesses in Maharashtra,' or 'any company that needs our product.' These answers describe a market, not a customer profile. The distinction matters more in industrial B2B than almost anywhere else — because in a sector where buying cycles run 6–18 months and proposals require significant investment, reaching the wrong company is not just inefficient, it is expensive.",

    sections: [
      {
        type: "h2",
        content: "What ICP Actually Means in Industrial B2B",
      },
      {
        type: "p",
        content:
          "An Ideal Customer Profile is a precise description of the specific type of organisation most likely to buy your product, derive significant value from it, and return for repeat business. In industrial B2B, a real ICP has six dimensions: industry and application (not just 'manufacturing' but 'Tier-1 automotive component suppliers producing safety-critical stampings'), company size and revenue, geography, buying maturity (do they have a procurement process for this category?), decision-making structure (who controls the buy?), and technical fit (does the application match the product's actual capability?).",
      },
      {
        type: "p",
        content:
          "Most industrial companies collapse these six dimensions into one or two — industry and geography — and call it an ICP. The result is an account list that is too large, too unfocused, and full of accounts that will never convert regardless of outreach quality.",
      },
      {
        type: "h2",
        content: "The Cost of a Vague ICP",
      },
      {
        type: "p",
        content:
          "A poorly defined ICP creates compounding problems at every stage of the pipeline. Outreach volume increases because more accounts are targeted. Response rates fall because the messaging cannot be specific enough to resonate. The sales team spends time on qualification conversations that go nowhere. Proposals are written for companies that cannot or will not buy. Follow-up resources are spread across too many accounts to be disciplined on any of them.",
      },
      {
        type: "p",
        content:
          "The financial impact is direct: sales cost per acquisition rises, conversion rate on proposals falls, and the pipeline contains a high proportion of dead or stalled opportunities that consume reporting and review time without producing revenue.",
      },
      {
        type: "h2",
        content: "How to Build a Real Industrial ICP",
      },
      {
        type: "p",
        content:
          "The most reliable starting point is the existing customer base. Identify the top 10–15% of current customers by revenue, margin, and ease of doing business — the accounts that buy predictably, pay reliably, and require relatively little post-sale service. Then build a detailed profile of those accounts across all six dimensions.",
      },
      {
        type: "ul",
        content: [
          "Industry and specific application — not just 'process industry' but 'chlor-alkali plants requiring corrosion-resistant fluid handling systems'.",
          "Revenue range — which turnover band corresponds to a buying budget that matches your pricing?",
          "Geography — which markets have the procurement infrastructure to evaluate and approve your product?",
          "Buying maturity — does the company have a structured vendor approval process for your product category?",
          "Decision-making unit — is the buy controlled by a plant head, a purchase committee, a group procurement function?",
          "Technical qualification — which product specifications, certifications, or application requirements are mandatory for a fit?",
        ],
      },
      {
        type: "h2",
        content: "Operationalising the ICP: From Definition to Target List",
      },
      {
        type: "p",
        content:
          "A completed ICP definition is useful but not yet actionable. The next step is translating it into a target account list — the specific organisations that match the profile, in ranked order of fit and potential. This requires market research: identifying companies in the target industries, filtering by size and geography, cross-referencing against known buying patterns, and mapping the decision-making contacts at each account.",
      },
      {
        type: "p",
        content:
          "For most industrial companies, this research step is where the ICP work stops — because they do not have the research capacity or the outreach capability to make use of a large, well-structured target list. Building that capability, or partnering with someone who has it, is the step that converts a good strategy document into a working pipeline.",
      },
      {
        type: "h2",
        content: "The Compounding Effect on Conversion Rates",
      },
      {
        type: "p",
        content:
          "The most immediate impact of a tighter ICP is visible in proposal conversion rates. When proposals are submitted only to accounts that genuinely fit the profile — correct application, appropriate size, verified buying authority, established need — conversion rates improve substantially. Resources that were previously spread across 50 marginal opportunities can be concentrated on 15 high-fit accounts, with significantly more depth of engagement, more thorough pre-proposal discovery, and more relevant proposals.",
      },
      {
        type: "p",
        content:
          "The second-order effect is on the sales team's time. Qualification conversations are shorter because the account list already contains pre-qualified companies. Proposal writing is faster because the requirements are more predictable. Follow-up is more disciplined because the number of active opportunities is smaller and each one has a higher probability of closing.",
      },
    ],

    faq: [
      {
        q: "Our product serves multiple industries — does that mean our ICP has to be broad?",
        a: "No. Multiple industries means multiple ICPs — one for each application segment. What it should not mean is a single vague profile that tries to describe all of them simultaneously. A company that serves both automotive Tier-1 suppliers and chemical plant operators has two distinct buyer profiles, two distinct decision-making structures, and two distinct sets of value propositions. Treating them as one produces outreach and proposals that resonate with neither.",
      },
      {
        q: "How specific should our ICP actually be?",
        a: "Specific enough that someone could use it to build a target account list without asking you to clarify. If the profile could describe 10,000 companies, it is not specific enough. If it describes fewer than 50 reachable companies, it may be too narrow. For most industrial companies, a well-defined ICP for a single segment should describe somewhere between 200 and 2,000 realistic target accounts — enough to sustain a multi-year pipeline development effort.",
      },
      {
        q: "Can we have more than one ICP?",
        a: "Yes, but each one requires separate outreach, separate messaging, separate decision-maker mapping, and separate follow-up resources. Running two ICP-led campaigns simultaneously is entirely viable if you have the execution capacity. Running five simultaneously without the capacity to execute properly on any of them produces the same outcome as having no ICP at all.",
      },
      {
        q: "How do we know if our current ICP is wrong?",
        a: "Look at your proposal conversion rate, your average sales cycle length, and the proportion of proposals that go to 'no decision'. If conversion is below 20%, cycle length is longer than expected for your product category, or 'no decision' is a frequent outcome, the most likely cause is that you are submitting proposals to accounts that should have been disqualified earlier. A wrong ICP keeps those accounts in the pipeline instead of removing them at the qualification stage.",
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // ARTICLE 3
  // ──────────────────────────────────────────────────────────────────────────
  {
    slug: "how-to-structure-a-b2b-sales-team-for-an-engineering-company",
    title: "How to Structure a B2B Sales Team for an Engineering Company",
    description: "Most engineering companies structure their sales team around relationships, not process. This article outlines the right structure for building a scalable B2B sales function.",
    category: "Sales Organisation",
    readTime: "8 min",
    date: "2026-08-04",
    image: images["post-sales-team-structure"],
    lead:
      "Most engineering companies build their first sales function by promoting a good engineer or hiring a generalist salesperson and hoping the product sells itself. Sometimes this works in the short term — technical credibility carries a sales conversation further than personality in industrial B2B. But it is not a scalable sales organisation. It is one person, doing everything, without a system — and when that person leaves, the pipeline leaves with them.",

    sections: [
      {
        type: "h2",
        content: "The Hiring Problem Most Companies Face",
      },
      {
        type: "p",
        content:
          "Engineering company founders frequently underestimate how different industrial sales is from other B2B categories. Industrial buying decisions involve long evaluation cycles, multiple stakeholders, technical qualification requirements, and procurement processes that can span 6–18 months. A salesperson who has succeeded in FMCG, IT services, or financial products may have excellent interpersonal skills but no framework for navigating a plant manager's technical objections or a purchase committee's vendor-approval process.",
      },
      {
        type: "p",
        content:
          "The result is a high first-year attrition rate for sales hires in engineering companies — not because the salespeople are bad, but because they are placed into a role without the domain knowledge, support systems, or clear process documentation that would allow them to succeed. They spend months learning the product, struggle to get qualified meetings, and leave before they have generated meaningful pipeline.",
      },
      {
        type: "h2",
        content: "The Four Core Roles in a Structured Industrial Sales Team",
      },
      {
        type: "p",
        content:
          "A functional B2B sales team for an engineering company requires four distinct roles, which can be filled by four people, shared between fewer, or outsourced — but cannot all be collapsed into one without creating bottlenecks:",
      },
      {
        type: "ul",
        content: [
          "Market researcher / business development researcher. Responsible for identifying target accounts, mapping decision-makers, building and maintaining the account universe, and providing the intelligence the outreach team needs to engage effectively. This role is frequently missing in early-stage sales teams, which means outreach begins without the right contacts or context.",
          "Inside sales / SDR. Responsible for outbound prospecting — calls, emails, LinkedIn, follow-up — converting account lists into qualified conversations. This is a high-volume, process-driven role that requires discipline and resilience, not deep technical knowledge.",
          "Sales executive / business development manager. Responsible for discovery conversations, technical qualification, site visits where appropriate, and navigating the buying process through to proposal and close. This role requires both technical credibility and commercial skill — the rarest combination in industrial B2B.",
          "Sales manager / coordinator. Responsible for pipeline visibility, CRM hygiene, performance tracking, and coordination across the team. In early-stage teams this is frequently the founder — which is fine as a transitional arrangement but creates scale constraints.",
        ],
      },
      {
        type: "h2",
        content: "Hire vs. Outsource: A Practical Framework",
      },
      {
        type: "p",
        content:
          "The decision between hiring and outsourcing the sales function depends on three variables: time to first revenue requirement, internal management bandwidth, and the need for institutional knowledge retention.",
      },
      {
        type: "p",
        content:
          "If the business needs pipeline results within 3–6 months and does not have a senior sales leader who can manage a new hire through the ramp period, outsourcing the market research and inside-sales functions to an experienced B2B growth partner is typically faster and lower-risk. A seasoned external team with established processes, tooling, and domain knowledge can reach qualified decision-makers faster than a new hire who is simultaneously learning the product, the market, and the sales process.",
      },
      {
        type: "p",
        content:
          "If the business is planning for a 12–24 month build and has the management bandwidth to support a proper onboarding and ramp process, an internal hire in the sales executive role — supported by an external research and inside-sales function — is often the right long-term structure. The institutional product knowledge stays internal; the prospecting and pipeline development work is handled by the external team.",
      },
      {
        type: "h2",
        content: "Target Setting That Produces Pipeline, Not Just Activity",
      },
      {
        type: "p",
        content:
          "The most common target-setting mistake in industrial sales teams is measuring activity metrics — calls made, emails sent, meetings completed — rather than pipeline progression metrics. Activity metrics are easy to hit and easy to game; they reward effort but not effectiveness. A salesperson can make 80 calls a week and produce no qualified pipeline if the calls are to the wrong contacts at the wrong companies.",
      },
      {
        type: "p",
        content:
          "Effective targets in industrial B2B are structured around pipeline stages: number of new qualified accounts added to the target list, number of decision-maker conversations opened, number of opportunities at discovery stage, number at proposal stage, and number closed. Each stage has a conversion benchmark based on the product, market, and sales cycle — and variances from benchmark at each stage show exactly where the sales function is underperforming.",
      },
      {
        type: "h2",
        content: "The Metrics That Actually Matter in Industrial B2B",
      },
      {
        type: "ul",
        content: [
          "Pipeline coverage ratio: total pipeline value divided by revenue target. For industrial B2B with 6–18 month cycles, a coverage ratio of 3×–5× is typically required to hit targets.",
          "Stage conversion rates: the percentage of opportunities that move from each pipeline stage to the next. Low conversion at early stages (prospect to conversation) indicates targeting or outreach quality issues. Low conversion at late stages (proposal to close) indicates qualification or commercial issues.",
          "Average sales cycle length: how long opportunities spend in the pipeline before closing or dying. Increasing cycle length is an early warning sign of pipeline quality problems.",
          "Follow-up completion rate: the percentage of prospects who receive the scheduled follow-up within the committed timeframe. This single metric has a higher correlation with close rates in industrial B2B than almost any other activity measure.",
        ],
      },
      {
        type: "h2",
        content: "Building a Sales Function That Survives Personnel Changes",
      },
      {
        type: "p",
        content:
          "The test of a well-built sales function is what happens when a key person leaves. If the pipeline is maintained in the CRM with full stage documentation, follow-up history, and decision-maker contact details — and if the process is documented clearly enough for a new person to pick up mid-cycle — the departure creates a disruption, not a catastrophe.",
      },
      {
        type: "p",
        content:
          "Most industrial companies fail this test because their pipeline lives in a salesperson's head and phone. The relationships are personal, the follow-up is untracked, and the knowledge of which accounts are active, at what stage, and with which contacts walks out of the door with the individual. Building CRM discipline and process documentation into the sales function from the beginning — not as an afterthought — is what creates a scalable, person-independent sales organisation.",
      },
    ],

    faq: [
      {
        q: "When is the right time to hire a dedicated salesperson?",
        a: "When the founder or business owner is spending more than 30% of their time on sales activity and the business has validated that the product finds consistent product-market fit with a definable customer type. Hiring before validation means the salesperson is learning alongside the business, which is inefficient. Hiring too late means founder time is constrained for too long, limiting growth. A useful interim solution is outsourcing the pipeline development function while keeping discovery and closing in-house until there is enough validated pipeline to justify a full-time hire.",
      },
      {
        q: "What should we pay a B2B salesperson in the industrial sector in India?",
        a: "The range is wide depending on experience level, geography, and the technical complexity of the product. For an inside sales or SDR role in a mid-tier industrial market, ₹4–8 lakh per annum is typical. For a sales executive with domain knowledge and a track record of closing industrial accounts, ₹10–20 lakh plus incentives is more appropriate. Senior business development managers for enterprise industrial accounts can command ₹20–40 lakh depending on the sector. Commission structures typically add 20–40% on top of base when targets are met.",
      },
      {
        q: "How do we set realistic first-year targets for a new salesperson?",
        a: "Expect the first three months to be primarily ramp time — product learning, market mapping, and building the first outreach lists. Months four through six typically produce the first qualified conversations. Months seven through twelve begin to generate pipeline that closes, but in industrial B2B with a 6–18 month cycle, the first closes from a new hire often happen in months 12–18. Setting revenue targets for the first year that require meaningful closes from cold-start outreach is usually unrealistic. Better to target pipeline generation metrics in the first year and revenue metrics from year two.",
      },
      {
        q: "What is the most common mistake companies make when building a sales team?",
        a: "Hiring the sales executive before the research and inside-sales capability. A senior sales executive's time is most valuable in discovery conversations, technical qualification, and closing — not in building account lists, cold calling, and chasing follow-ups. When the executive is forced to do their own prospecting because there is no support infrastructure, their productivity is a fraction of what it should be, their activity becomes inconsistent, and they typically leave within 12–18 months out of frustration. Build the research and outreach foundation first — even if it is outsourced — and hire the executive into a functioning pipeline.",
      },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function RenderSection({ section }: { section: Section }) {
  switch (section.type) {
    case "h2":
      return (
        <h2 className="font-sans font-semibold text-2xl text-foreground mt-12 mb-4 leading-snug">
          {section.content as string}
        </h2>
      );
    case "h3":
      return (
        <h3 className="font-sans font-semibold text-xl text-foreground mt-8 mb-3">
          {section.content as string}
        </h3>
      );
    case "p":
      return (
        <p className="text-foreground/80 text-base leading-[1.8] mb-0">
          {section.content as string}
        </p>
      );
    case "ul":
      return (
        <ul className="my-2 flex flex-col gap-3 pl-0">
          {(section.content as string[]).map((item, i) => (
            <li key={i} className="flex gap-3 items-start">
              <span className="text-primary shrink-0 font-mono text-sm mt-1">·</span>
              <span className="text-foreground/80 text-base leading-[1.8]">{item}</span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="my-2 flex flex-col gap-3 pl-0">
          {(section.content as string[]).map((item, i) => (
            <li key={i} className="flex gap-3 items-start">
              <span className="text-primary shrink-0 font-mono text-sm mt-0.5 tabular-nums w-5">{i + 1}.</span>
              <span className="text-foreground/80 text-base leading-[1.8]">{item}</span>
            </li>
          ))}
        </ol>
      );
    default:
      return null;
  }
}

/** Slugs with a full article at /insights/:slug — the genuine Insights articles. */
export const insightsArticleSlugs = new Set(articles.map((a) => a.slug));

export function InsightsPostPage() {
  const { openContactModal } = useContactModal();
  const { slug } = useParams<{ slug: string }>();
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="w-full py-32 px-6 text-center">
        <p className="text-muted-foreground mb-6">Article not found.</p>
        <Link href="/insights" className="btn-primary">
          Back to Insights
        </Link>
      </div>
    );
  }

  // Per-article Article schema for GEO/AEO
  const articleJsonLd = {
    "@type": "Article",
    "@id": `${SITE_URL}/insights/${article.slug}`,
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    author: { "@type": "Organization", name: "MOTSB2B", url: SITE_URL },
    publisher: { "@type": "Organization", name: "MOTSB2B", url: SITE_URL },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/insights/${article.slug}` },
  };

  const faqJsonLd = {
    "@type": "FAQPage",
    mainEntity: article.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="w-full">
      <SEO
        title={article.title}
        description={article.description}
        canonical={`/insights/${article.slug}`}
        type="article"
        article={{ publishedTime: article.date, author: "MOTSB2B" }}
        jsonLd={[articleJsonLd, faqJsonLd]}
      />
      {/* Hero image */}
      <div className="w-full max-w-5xl mx-auto px-6 pt-24 md:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <ImagePanel
            entry={article.image}
            aspectClass="aspect-[21/9]"
            className="w-full mb-10"
          />
        </motion.div>
      </div>

      {/* Article content */}
      <article className="max-w-3xl mx-auto px-6 pb-32">
        {/* Meta */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap items-center gap-3 mb-6"
        >
          <span className="px-2.5 py-1 rounded bg-[rgba(205,62,45,0.10)] border border-primary/20 text-[10px] font-bold uppercase tracking-wider text-primary">
            {article.category}
          </span>
          <span className="font-mono text-xs text-muted-foreground">{article.readTime} read</span>
          <span className="font-mono text-xs text-muted-foreground">·</span>
          <span className="font-mono text-xs text-muted-foreground">{formatDate(article.date)}</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="font-sans font-bold text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight mb-8 tracking-tight"
        >
          {article.title}
        </motion.h1>

        {/* Lead paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-foreground/70 leading-relaxed mb-10 border-l-2 border-primary pl-6"
        >
          {article.lead}
        </motion.p>

        {/* Divider */}
        <div className="border-t border-border mb-10" />

        {/* Body sections */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex flex-col gap-5"
        >
          {article.sections.map((section, i) => (
            <RenderSection key={i} section={section} />
          ))}
        </motion.div>

        {/* FAQ */}
        <div className="mt-16 pt-10 border-t border-border">
          <h2 className="font-sans font-semibold text-2xl text-foreground mb-8">
            Frequently asked questions
          </h2>
          <div className="flex flex-col gap-6">
            {article.faq.map((item, i) => (
              <div key={i} className="rounded-xl border border-border bg-card p-6">
                <h3 className="font-sans font-semibold text-base text-foreground mb-3">
                  {item.q}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer nav */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <Link href="/insights" className="text-primary text-sm font-medium hover:underline">
            ← Back to Insights
          </Link>
          <button type="button" onClick={() => openContactModal()} className="btn-primary !py-2.5 !px-5 !text-sm">
            Get Your B2B Growth Plan
          </button>
        </div>
      </article>
    </div>
  );
}
