import { motion } from "framer-motion";
import { Link } from "wouter";
import { TrendingDown, Target, Users } from "lucide-react";
import { ImagePanel } from "@/components/ImagePanel";
import { images } from "@/data/images";
import { SEO } from "@/components/SEO";

// ─────────────────────────────────────────────────────────────────────────────
// LOAD-BEARING: field names slug / title / excerpt / date / category /
// readTime must not be renamed — they are detected by the automated
// content-publishing pipeline. The icon and image fields are additive.
// ─────────────────────────────────────────────────────────────────────────────

export const posts = [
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

const PLACEHOLDER_POSTS = [
  {
    title: "How to Build a B2B Outbound Programme That Survives Leadership Changes",
    category: "Pipeline",
    readTime: "7 min",
  },
  {
    title: "ABM vs Lead Generation: Which Approach Is Right for Your Industrial Business?",
    category: "Strategy",
    readTime: "5 min",
  },
  {
    title: "The Follow-Up Problem: Why Most Industrial Sales Teams Lose Pipeline They Already Have",
    category: "Sales Organisation",
    readTime: "6 min",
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
      url: "https://motsb2b.com/insights",
      publisher: { "@type": "Organization", name: "MOTSB2B" },
      blogPost: posts.map((p) => ({
        "@type": "BlogPosting",
        headline: p.title,
        description: p.excerpt,
        datePublished: p.date,
        url: `https://motsb2b.com/insights/${p.slug}`,
        author: { "@type": "Organization", name: "MOTSB2B" },
        publisher: { "@type": "Organization", name: "MOTSB2B" },
      })),
    },
  ];

  return (
    <div className="w-full">
      <SEO
        title="B2B Sales & Pipeline Insights for Industrial Businesses"
        description="Practical articles on B2B pipeline development, ICP targeting, referral strategy, and sales team structure for Indian engineering and manufacturing companies."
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
                  <Link href={`/insights/${post.slug}`} className="block shrink-0">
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
                    <Link href={`/insights/${post.slug}`}>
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
                      href={`/insights/${post.slug}`}
                      className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1.5 w-fit"
                    >
                      Read article →
                    </Link>
                  </div>
                </motion.article>
              );
            })}

            {/* Placeholder cards for upcoming articles */}
            {PLACEHOLDER_POSTS.map((placeholder, idx) => (
              <motion.article
                key={`placeholder-${idx}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: (posts.length + idx) * 0.08 }}
                className="card-base flex flex-col overflow-hidden opacity-55"
                aria-label={`Coming soon: ${placeholder.title}`}
              >
                {/* Image placeholder */}
                <div className="aspect-video w-full" style={{ background: "linear-gradient(135deg, #f0efed, #e8e7e4)" }}>
                  <div className="h-full flex items-center justify-center">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9a9a9a]">Coming Soon</span>
                  </div>
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[rgba(0,0,0,0.05)] border border-border">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#9a9a9a]">
                        {placeholder.category}
                      </span>
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">{placeholder.readTime} read</span>
                  </div>
                  <h3 className="font-sans font-semibold text-xl text-[#9a9a9a] mb-3 leading-snug">
                    {placeholder.title}
                  </h3>
                  <div className="flex-1" />
                  <span className="text-sm text-[#b0b0b0] mt-4">Article publishing soon</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
