import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const milestones = [
  {
    title: "Growth Audit",
    desc: "Baseline assessment of your current pipeline, win rates, and sales infrastructure."
  },
  {
    title: "Market Blueprint",
    desc: "ICP definition and precise targeting of your total addressable market."
  },
  {
    title: "Pipeline Build",
    desc: "Systematic outreach and multi-stakeholder engagement to generate qualified meetings."
  },
  {
    title: "Pursuit Execution",
    desc: "Managing the complex enterprise sales cycle from first meeting to proposal defence."
  },
  {
    title: "Revenue Ops",
    desc: "Installing the CRM discipline and review cadence that makes growth predictable."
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

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="w-full py-24 md:py-32 px-6" ref={containerRef}>
      <div className="max-w-3xl mx-auto">
        <div className="mb-16">
          <span className="text-eyebrow mb-4 block">HOW WE WORK</span>
          <h2 className="heading-2">From zero pipeline to revenue predictability.</h2>
        </div>

        <div className="relative pl-8 md:pl-16">
          <svg 
            className="absolute left-[15px] top-4 w-[2px] h-[calc(100%-32px)] overflow-visible"
            preserveAspectRatio="none"
          >
            <line x1="0" y1="0" x2="0" y2="100%" stroke="hsl(var(--border))" strokeWidth="2" />
            <line 
              x1="0" 
              y1="0" 
              x2="0" 
              y2="100%" 
              stroke="hsl(var(--primary))" 
              strokeWidth="2"
              strokeDasharray="100"
              strokeDashoffset={prefersReducedMotion ? 0 : 100 - (progress * 100)}
              pathLength="100"
              className="transition-all duration-100 ease-linear"
            />
          </svg>

          <div className="flex flex-col gap-16 md:gap-24 relative z-10">
            {milestones.map((milestone, idx) => {
              const itemThreshold = idx / (milestones.length - 1);
              const isActive = prefersReducedMotion || progress >= itemThreshold - 0.1;
              
              return (
                <motion.div 
                  key={idx}
                  className="relative"
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                  animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <div 
                    className={`absolute -left-[37px] md:-left-[69px] top-1.5 w-3 h-3 rounded-full border-2 transition-colors duration-300 ${
                      isActive ? 'bg-primary border-primary' : 'bg-background border-border'
                    }`} 
                  />
                  
                  <div className="flex items-baseline gap-4 mb-2">
                    <span className="font-mono text-primary font-medium text-sm">0{idx + 1}</span>
                    <h3 className="text-xl md:text-2xl font-medium">{milestone.title}</h3>
                  </div>
                  <p className="body-text text-muted-foreground ml-9 md:ml-[34px]">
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
