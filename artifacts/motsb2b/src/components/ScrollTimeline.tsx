import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const milestones = [
  {
    title: "Identify Target Accounts",
    desc: "Build the account universe based on ICP and market fit — the right industries, company profiles, and geographies before any outreach begins."
  },
  {
    title: "Research Companies & Decision-Makers",
    desc: "Systematic research into each target account — products, applications, org structure, and the people who influence and make purchasing decisions."
  },
  {
    title: "Multi-Channel Outreach",
    desc: "Execute structured outreach across email, LinkedIn, calling, and WhatsApp with account-specific messaging — never generic broadcast."
  },
  {
    title: "Discovery & Gap Identification",
    desc: "Engage prospects in structured discovery conversations to understand current vendors, pain points, application requirements, and buying timelines."
  },
  {
    title: "Opportunity Assessment & Qualification",
    desc: "Qualify each opportunity against defined criteria — budget, authority, need, and timing — before progressing it through the pipeline."
  },
  {
    title: "Appointment Setting & Pipeline Progression",
    desc: "Convert qualified conversations into confirmed meetings. Brief your commercial or technical team for every handoff."
  },
  {
    title: "Tracking, Follow-Up & Reporting",
    desc: "Ongoing CRM management, disciplined follow-up on every open opportunity, and weekly pipeline reports with full stage-level visibility."
  },
  {
    title: "Review, Optimisation & Improvement",
    desc: "Regular review of outreach performance, qualification rates, and pipeline velocity — with continuous refinement of messaging, targeting, and process."
  }
];

export function ScrollTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const totalScrollable = rect.height;
      const scrolled = windowHeight / 2 - rect.top;

      let p = scrolled / totalScrollable;
      p = Math.max(0, Math.min(1, p));

      setProgress(p);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="w-full py-24 md:py-32 px-6" ref={containerRef}>
      <div className="max-w-3xl mx-auto">
        <div className="mb-16">
          <span className="text-eyebrow mb-4 block">HOW WE WORK</span>
          <h2 className="heading-2">The 8-step execution process.</h2>
        </div>

        <div className="relative pl-10 md:pl-16">
          {/* Background line */}
          <div className="absolute left-[15px] md:left-[15px] top-2 bottom-2 w-px bg-border" />

          {/* Animated progress line */}
          <svg
            className="absolute left-[15px] md:left-[15px] top-2 w-px overflow-visible pointer-events-none"
            style={{ height: 'calc(100% - 16px)' }}
            preserveAspectRatio="none"
          >
            <line
              x1="0.5"
              y1="0"
              x2="0.5"
              y2="100%"
              stroke="hsl(var(--primary))"
              strokeWidth="2"
              strokeDasharray="100"
              strokeDashoffset={prefersReducedMotion ? 0 : 100 - (progress * 100)}
              pathLength="100"
              style={{ transition: 'stroke-dashoffset 0.1s linear' }}
            />
          </svg>

          <div className="flex flex-col gap-14 md:gap-16 relative z-10">
            {milestones.map((milestone, idx) => {
              const itemThreshold = idx / (milestones.length - 1);
              const isActive = prefersReducedMotion || progress >= itemThreshold - 0.08;

              return (
                <motion.div
                  key={idx}
                  className="relative"
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                  animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.2, y: 16 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                >
                  {/* Node dot */}
                  <div
                    className={`absolute -left-[37px] md:-left-[37px] top-2 w-3 h-3 rounded-full border-2 transition-colors duration-400 ${
                      isActive ? 'bg-primary border-primary' : 'bg-background border-border'
                    }`}
                  />

                  <div className="flex items-baseline gap-4 mb-2">
                    <span className="font-mono text-primary font-medium text-xs tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-xl md:text-2xl font-medium">{milestone.title}</h3>
                  </div>
                  <p className="body-text text-muted-foreground ml-9 text-sm leading-relaxed">
                    {milestone.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
