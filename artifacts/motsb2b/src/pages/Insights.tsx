import { motion } from "framer-motion";
import { Link } from "wouter";

export function Insights() {
  const posts = [
    {
      tag: "PIPELINE",
      time: "6 min",
      title: "Why Referral-Only Pipelines Are a Silent Liability",
      excerpt: "Most industrial companies do not know they have a pipeline problem until they need growth. Here is how to diagnose referral dependency before it becomes a crisis."
    },
    {
      tag: "STRATEGY",
      time: "5 min",
      title: "The ICP Problem in Industrial Sales",
      excerpt: "Ideal Customer Profile is not a marketing concept. For manufacturing companies, a precise ICP is the difference between a 30% and a 70% conversion rate on proposals."
    },
    {
      tag: "SALES ORGANISATION",
      time: "8 min",
      title: "How to Structure a B2B Sales Team for an Engineering Company",
      excerpt: "When to hire your first salesperson, what to pay them, and how to set targets that produce pipeline, not just activity."
    },
    {
      tag: "CONVERSION",
      time: "4 min",
      title: "The Proposal That Loses Before It Is Submitted",
      excerpt: "80% of proposal losses are decided before the document is written. A framework for stakeholder mapping and timing in high-value industrial sales."
    },
    {
      tag: "RETENTION",
      time: "7 min",
      title: "Account Expansion in Industrial B2B: The Wallet Share Framework",
      excerpt: "Your existing accounts are your highest-margin growth opportunity. Why most industrial companies under-harvest them and how to fix it systematically."
    },
    {
      tag: "MARKET ENTRY",
      time: "6 min",
      title: "Selling to Indian PSUs: What Commercial Companies Get Wrong",
      excerpt: "Government and PSU procurement in India follows a logic that commercial B2B sales does not. A practical guide to navigating it without losing margin."
    }
  ];

  return (
    <div className="w-full">
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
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
            className="body-text text-muted-foreground mx-auto"
          >
            Practical thinking on B2B sales, pipeline building, and revenue operations — written for industrial and manufacturing businesses.
          </motion.p>
        </div>
      </section>

      <section className="pb-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.map((post, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: (idx % 2) * 0.1 }}
                className="card-base p-8 md:p-10 flex flex-col group"
              >
                <div className="flex items-center gap-4 mb-8">
                  <span className="px-3 py-1 rounded bg-[rgba(212,98,42,0.12)] text-primary text-[10px] font-bold uppercase tracking-wider">
                    {post.tag}
                  </span>
                  <span className="text-xs font-mono text-muted-foreground">
                    {post.time} read
                  </span>
                </div>
                
                <h3 className="text-2xl font-medium mb-4 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                
                <p className="body-text text-muted-foreground mb-10 flex-1">
                  {post.excerpt}
                </p>
                
                <Link href="/insights" className="text-sm font-medium border-b border-transparent group-hover:border-primary text-foreground group-hover:text-primary w-fit transition-all pb-1">
                  Read article
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
