import { motion } from "framer-motion";
import { Link } from "wouter";
import { ImagePanel } from "@/components/ImagePanel";
import { images } from "@/data/images";
import { SEO } from "@/components/SEO";
import { SITE_URL } from "@/config/site";
import { useContactModal } from "@/hooks/useContactModal";

// ─────────────────────────────────────────────────────────────────────────────
// Restructured to match the /insights/:slug article template
// (see InsightsPostPage.tsx) instead of the original pSEO-pipeline layout —
// same hero image treatment, meta row, typography, and FAQ accordion.
// Route stays /pipeline-generation-for-engineering-firms (already published).
// ─────────────────────────────────────────────────────────────────────────────

type Section = { type: "h2" | "h3" | "p" | "ul" | "ol"; content: string | string[] };
type FAQ = { q: string; a: string };

const META = {
  title: "Pipeline Generation for Engineering Firms",
  description:
    "Struggling to build consistent B2B pipeline for your engineering business? MOTSB2B combines strategy, execution, and accountability to build it.",
  category: "Landing",
  readTime: "15 min",
  date: "2026-08-12",
  lead: "Engineering firms lose deals not from lack of capability, but from entering too late and following up too rarely. This page covers how Indian engineering businesses build a qualified, repeatable sales pipeline that reaches the right buyers before the shortlist is already closed.",
};

const SECTIONS: Section[] = [
  {
    type: "p",
    content:
      "Pipeline generation for engineering firms works differently from standard B2B lead generation, and treating them as the same thing is one of the most common reasons engineering businesses stall in their growth. This page is built specifically for Indian engineering, manufacturing, and industrial businesses that need a structured, repeatable way to fill their sales pipeline with qualified opportunities.",
  },
  {
    type: "p",
    content:
      "The focus here is not on generating lists of names. It is on building a pipeline that moves real prospects through real stages, toward signed contracts. MOTSB2B's B2B growth and sales execution services are designed exactly for this: combining strategy, execution, and accountability for businesses that sell complex, high-value services in industrial markets.",
  },

  { type: "h2", content: "Why Pipeline Generation Is Different for Engineering Firms" },
  {
    type: "p",
    content:
      "Engineering sales cycles are structurally different from most B2B categories. Average sales cycles run between three and twelve months, significantly longer than professional services or SaaS. That timeline changes everything about how pipeline must be built and managed.",
  },
  {
    type: "p",
    content:
      "The buyers themselves add another layer of complexity. Engineering firms are typically selling to plant heads, project directors, and procurement managers who evaluate vendors on technical fit before any commercial discussion begins. Credibility is the entry point, not the pitch.",
  },
  {
    type: "p",
    content: "Building a strong B2B pipeline for engineering companies is harder because of a few structural realities most firms live with but rarely fix:",
  },
  {
    type: "ul",
    content: [
      "Long decision cycles mean opportunities that look warm today can stall for quarters without a disciplined follow-up process.",
      "Technical gatekeeping means generic outreach is filtered out early — buyers need to trust your domain knowledge before they will engage commercially.",
      "Referral dependence creates pipelines that feel full until they suddenly are not. When a key client pauses or a referral source goes quiet, there is no backup flow of qualified opportunities.",
      "No repeatable process means pipeline size fluctuates with project wins and losses rather than with deliberate outreach activity.",
    ],
  },
  {
    type: "p",
    content:
      "Most engineering firms recognise these problems but treat them as industry facts rather than fixable gaps. A structured, outreach-led approach directly addresses each one — the foundation behind MOTSB2B's B2B growth and sales execution services, built specifically for Indian engineering, manufacturing, and industrial businesses.",
  },

  { type: "h2", content: "The Core Problem: Feast-or-Famine Pipeline in Engineering" },
  {
    type: "p",
    content:
      "Most engineering firms do not have a dedicated sales function. Business development responsibility falls on principals, project engineers, or technical leads who are simultaneously delivering work for existing clients. This is the seller-doer model, and it is the structural root of feast-or-famine revenue in engineering businesses.",
  },
  {
    type: "p",
    content:
      "The problem is predictable: when project workload rises, outreach stops. When a project winds down, the team scrambles to fill the gap. Most engineering and professional services firms have no repeatable process governing how new opportunities are identified and pursued.",
  },
  { type: "p", content: "Without a structured sales pipeline for engineering businesses, the consequences compound quickly:" },
  {
    type: "ul",
    content: [
      "Outreach is reactive, triggered by capacity gaps rather than a consistent rhythm.",
      "Revenue becomes lumpy, making cash flow planning and resource allocation difficult.",
      "Forecasting is unreliable, because there is no visible pipeline to measure — only a vague sense of who might call next.",
    ],
  },
  {
    type: "p",
    content:
      "The answer is not simply generating more leads. More unqualified contacts handed to already-stretched technical staff only adds noise. The real solution is a repeatable pipeline that runs independently of project delivery cycles and keeps qualified opportunities moving forward at every stage — the gap MOTSB2B's B2B growth and sales execution services are built to close.",
  },

  { type: "h2", content: "Five Pipeline Generation Strategies That Work for Engineering Firms" },
  {
    type: "p",
    content:
      "Effective B2B pipeline building for engineering firms requires strategies matched to long sales cycles, technical decision-makers, and procurement processes that can run six to eighteen months. The five approaches below are structured around how engineering buyers actually evaluate and select partners.",
  },

  { type: "h3", content: "1. Build a Precise Ideal Client Profile Before Any Outreach" },
  {
    type: "p",
    content:
      "Qualified pipeline generation begins before a single outreach message is sent. Without a precise ideal client profile (ICP), even the most disciplined outreach fills the pipeline with poorly matched prospects that consume time and rarely close.",
  },
  { type: "p", content: "A useful ICP for an engineering business goes beyond \"mid-sized manufacturers.\" It defines:" },
  {
    type: "ul",
    content: [
      "Industry segment — process industries, infrastructure, automotive, pharmaceuticals, or another specific vertical",
      "Company size and capex profile — annual capital expenditure range or project budget thresholds",
      "Geography — regions, states, or industrial clusters relevant to your delivery capacity",
      "Project stage — early planning, active procurement, or expansion phase",
    ],
  },
  {
    type: "p",
    content:
      "A vague ICP produces volume without quality. MOTSB2B's B2B growth and sales execution services are built around qualified pipeline precisely because filling a pipeline with the wrong prospects is not a sales advantage — it is a hidden cost.",
  },

  { type: "h3", content: "2. Structured Cold Outreach to Technical Decision-Makers" },
  {
    type: "p",
    content:
      "Cold outreach for engineering firms fails when it opens with a company introduction. Technical decision-makers respond when a message names a specific problem they are already dealing with — generic value propositions get ignored; domain-specific language signals that the sender understands the work.",
  },
  {
    type: "p",
    content: "Outreach sequences that combine email, LinkedIn, and phone across a four to six week cadence outperform single-channel attempts. The structure matters:",
  },
  {
    type: "ul",
    content: [
      "Week one to two: problem-led email plus a LinkedIn connection with a relevant note",
      "Week three to four: follow-up referencing a domain-specific insight or question",
      "Week five to six: phone call or voice message timed to a likely decision window",
    ],
  },
  {
    type: "p",
    content:
      "Execution without accountability is where most outreach stalls. Tracking reply rates, follow-up completion, and pipeline movement at each stage is what separates a working sales pipeline from a list of contacts that never converts.",
  },

  { type: "h3", content: "3. Content That Demonstrates Technical Authority" },
  {
    type: "p",
    content:
      "Content marketing only earns its place in an engineering sales strategy when it is built to attract buyers who are already evaluating options, not just building general awareness. Case studies, technical briefs, and application notes reach prospects during active research — exactly when vendor preference begins to form.",
  },
  { type: "p", content: "Content should address the specific problems your ICP is trying to solve:" },
  {
    type: "ul",
    content: [
      "Equipment reliability and maintenance risk",
      "Compliance and regulatory challenges",
      "Project delivery timelines and cost overruns",
    ],
  },
  {
    type: "p",
    content:
      "Gated guides and checklists convert anonymous readers into identifiable pipeline. The contact who downloads a compliance checklist is a warmer prospect than one who simply visits a product page.",
  },

  { type: "h3", content: "4. Referral and Account Expansion Programs" },
  {
    type: "p",
    content:
      "Most referrals from engineering clients happen by accident — a client mentions your firm to a contact only because the moment happened to arise. A structured referral program replaces that passivity with a repeatable ask process.",
  },
  {
    type: "p",
    content:
      "Account expansion is equally underused. Existing clients frequently have adjacent projects, new facilities, or expanded scopes that never surface unless someone asks.",
  },
  {
    type: "ul",
    content: [
      "Map current client relationships to identify roles, divisions, or project types not yet engaged.",
      "Schedule periodic account reviews that go beyond delivery status into upcoming needs and referral potential.",
      "Formalize the referral ask at natural moments: project completion, milestone sign-off, or annual reviews.",
    ],
  },
  {
    type: "p",
    content:
      "Most new business from existing relationships flows from proactive account management rather than new outreach — this channel reduces cost-per-qualified-opportunity significantly while deepening client trust.",
  },

  { type: "h3", content: "5. CRM-Backed Pipeline Tracking and Stage Discipline" },
  {
    type: "p",
    content:
      "A pipeline without defined stages is just a contact list. Engineering-specific stages — initial contact, technical qualification, proposal, negotiation, and close — each require different actions and carry different probabilities.",
  },
  {
    type: "p",
    content:
      "Most engineering businesses need 3x to 4x their revenue target sitting in active pipeline to reliably hit goals. Firms with defined pipeline stages and regular review cadences consistently outperform those without them on both win rate and forecast accuracy.",
  },
  {
    type: "ul",
    content: [
      "Set stage-entry and exit criteria so every deal is classified consistently",
      "Hold weekly pipeline reviews to surface stalled deals before they go cold",
      "Track pipeline coverage ratio alongside revenue targets, not separately",
    ],
  },

  { type: "h2", content: "What Qualified Pipeline Actually Means for Engineering Businesses" },
  {
    type: "p",
    content:
      "\"Qualified\" is not a loose label applied after a first call. A genuinely qualified opportunity has four things in place: a real project with defined scope, an identified decision-maker with authority to approve vendors, an approximate budget or capex allocation, and a realistic timeline for engagement.",
  },
  {
    type: "ul",
    content: [
      "Real project — not an exploratory conversation, but an initiative that is funded or in active planning.",
      "Identified decision-maker — the person who can shortlist, approve, or influence vendor selection.",
      "Budget signal — some indication that money is allocated or being allocated for this scope of work.",
      "Timeline — a window in which a decision is expected, so follow-up can be structured and purposeful.",
    ],
  },
  {
    type: "p",
    content:
      "Without these criteria, engineering firms routinely spend senior technical and commercial hours on proposals that were never serious — a cost significant enough to meaningfully reduce win rates and profitability when left unmanaged.",
  },
  {
    type: "p",
    content:
      "Qualification criteria must be defined before outreach begins, not discovered during a discovery call. That front-loading is what separates pipeline generation from raw lead generation.",
  },

  { type: "h2", content: "How MOTSB2B Builds Pipeline for Indian Engineering Firms" },
  {
    type: "p",
    content:
      "MOTSB2B's B2B growth and sales execution services are built specifically for Indian engineering, manufacturing, and industrial businesses. The focus is narrow by design: pipeline generation for engineering firms requires sector-specific knowledge, not a generic outreach playbook adapted from SaaS or consulting.",
  },
  {
    type: "p",
    content:
      "What separates MOTSB2B from advisors and lead vendors is that strategy, execution, and accountability sit inside a single engagement. Clients do not coordinate between a consultant who sets direction, an agency that runs outreach, and a separate team tracking results.",
  },
  {
    type: "ul",
    content: [
      "Strategy — defining the ICP, messaging, and outreach sequence for technical buyers",
      "Execution — running the actual outreach and follow-up process",
      "Accountability — ownership of pipeline outcomes, not just activity metrics",
    ],
  },
  {
    type: "p",
    content:
      "The deliverable is qualified pipeline, not a report or a contact list. MOTSB2B is answerable for whether real conversations with real decision-makers are being generated and moved forward.",
  },
];

const FAQS: FAQ[] = [
  {
    q: "What is pipeline generation and how is it different from lead generation?",
    a: "Lead generation means finding potential contacts or getting inquiries, while pipeline generation is the fuller process of qualifying those contacts, nurturing them, and moving them through defined sales stages until a deal is closed. For engineering firms, this means tracking every prospect from first conversation to signed contract, not just collecting a list of names. MOTSB2B's B2B growth and sales execution services combine strategy, execution, and accountability to build that qualified pipeline end to end.",
  },
  {
    q: "How do engineering firms generate a consistent B2B sales pipeline?",
    a: "Start with a clear ICP — the exact technical decision-makers, industries, and deal sizes you serve best. Run structured, sequenced outreach to procurement heads, plant managers, and engineering leads so conversations keep moving without relying on occasional effort. Build credibility through case studies and technical proof points, and activate referrals with formal programs and CRM-backed tracking so accountability becomes a process, not an afterthought.",
  },
  {
    q: "How long does it typically take to build pipeline for an engineering business?",
    a: "Engineering sales cycles commonly run anywhere from 3 to 12 months, so pipeline built today may not convert to revenue for several quarters, making early and consistent outreach critical. With structured outreach activity, qualified pipeline visibility typically begins to emerge within 60 to 90 days, giving your team a clear picture of real opportunities in progress well before deals close.",
  },
  {
    q: "What KPIs should engineering firms track for pipeline generation?",
    a: "Qualified opportunities created per month tracks whether outreach is converting to real pipeline, not just activity. Pipeline coverage ratio measures total pipeline value against your revenue target. Average deal size helps prioritize higher-value accounts, and stage conversion rates with time-in-stage reveal where opportunities stall so you can fix bottlenecks before they cost you deals.",
  },
  {
    q: "Do Indian engineering firms need a dedicated sales team to generate pipeline?",
    a: "No, a dedicated sales team is not a requirement. Many Indian engineering firms start with a seller-doer model or an outsourced partner — the real driver of pipeline is a structured process with clear accountability, not headcount alone. MOTSB2B's B2B growth and sales execution services combine strategy, execution, and accountability in one engagement, so firms can generate qualified pipeline without building a full internal sales function from scratch.",
  },
  {
    q: "What makes pipeline generation for engineering firms different from other B2B sectors?",
    a: "Engineering buyers are typically technical decision-makers who require credibility and domain trust well before any commercial conversation begins, making pipeline generation far more relationship-dependent than in many other B2B sectors. Demand is also project-driven rather than continuous, so outreach must be timed to project cycles and budget allocation windows to have real commercial relevance.",
  },
];

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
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
    default:
      return null;
  }
}

export default function PipelineGenerationForEngineeringFirmsPage() {
  const { openContactModal } = useContactModal();
  const articleJsonLd = {
    "@type": "Article",
    "@id": `${SITE_URL}/pipeline-generation-for-engineering-firms`,
    headline: META.title,
    description: META.description,
    datePublished: META.date,
    author: { "@type": "Organization", name: "MOTSB2B", url: SITE_URL },
    publisher: { "@type": "Organization", name: "MOTSB2B", url: SITE_URL },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/pipeline-generation-for-engineering-firms` },
  };

  const faqJsonLd = {
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="w-full">
      <SEO
        title={META.title}
        description={META.description}
        canonical="/pipeline-generation-for-engineering-firms"
        type="article"
        article={{ publishedTime: META.date, author: "MOTSB2B" }}
        jsonLd={[articleJsonLd, faqJsonLd]}
      />

      {/* Hero image */}
      <div className="w-full max-w-5xl mx-auto px-6 pt-24 md:pt-32">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <ImagePanel
            entry={images["pipeline-generation-engineering-article-hero"]}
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
            {META.category}
          </span>
          <span className="font-mono text-xs text-muted-foreground">{META.readTime} read</span>
          <span className="font-mono text-xs text-muted-foreground">·</span>
          <span className="font-mono text-xs text-muted-foreground">{formatDate(META.date)}</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="font-sans font-bold text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight mb-8 tracking-tight"
        >
          {META.title}
        </motion.h1>

        {/* Lead paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-foreground/70 leading-relaxed mb-10 border-l-2 border-primary pl-6"
        >
          {META.lead}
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
          {SECTIONS.map((section, i) => (
            <RenderSection key={i} section={section} />
          ))}
        </motion.div>

        {/* FAQ */}
        <div className="mt-16 pt-10 border-t border-border">
          <h2 className="font-sans font-semibold text-2xl text-foreground mb-8">
            Frequently asked questions
          </h2>
          <div className="flex flex-col gap-6">
            {FAQS.map((item, i) => (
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
