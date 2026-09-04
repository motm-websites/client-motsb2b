import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useContactModal } from "@/hooks/useContactModal";

type Question = {
  id: string;
  question: string;
  options: string[];
};

const questions: Question[] = [
  {
    id: "q1",
    question: "Where does your B2B pipeline most often stall?",
    options: [
      "Generating qualified leads in new markets or accounts",
      "Converting meetings and conversations into proposals",
      "Proposals not converting — lost to competitors or no decision",
      "Existing accounts not growing despite good delivery"
    ]
  },
  {
    id: "q2",
    question: "How do your best clients currently find you?",
    options: [
      "Personal referrals and founder networks only",
      "Trade shows, exhibitions, and industry events",
      "Structured outbound by our team",
      "They come to us — we don't know exactly how"
    ]
  },
  {
    id: "q3",
    question: "How formalised is your current B2B sales process?",
    options: [
      "Largely informal and relationship-driven",
      "Some structure, but inconsistent and person-dependent",
      "Defined process exists, but with clear gaps",
      "Fully documented, tracked, and consistently followed"
    ]
  },
  {
    id: "q4",
    question: "What is the primary bottleneck in your sales execution?",
    options: [
      "Not enough outreach volume or market coverage",
      "Poor follow-up discipline after initial contact",
      "Weak qualification — too many low-fit opportunities",
      "No pipeline visibility or CRM accountability"
    ]
  }
];

type Result = {
  bottleneck: string;
  slug: string;
  analysis: (answers: Record<string, number>) => string;
  services: string[];
};

const results: Result[] = [
  {
    bottleneck: "Market Access Gap",
    slug: "market-access-gap",
    analysis: (a) => {
      const isReferralOnly = a["q2"] === 0 || a["q2"] === 3;
      const isInformal = a["q3"] === 0 || a["q3"] === 1;
      if (isReferralOnly && isInformal) {
        return "Your pipeline is almost entirely referral- and relationship-dependent, with no structured outreach reaching new accounts. This creates a hard ceiling on growth — and a fragile one. When key relationships move on, so does the pipeline. The priority is building an outbound system that reaches qualified accounts independently of any individual's network.";
      }
      return "Your pipeline is not reaching a large enough pool of qualified accounts in your target market. Without structured outreach across a defined account universe, growth depends on which prospects happen to find you — not on the quality of what you offer. A systematic ICP definition and outbound motion is the gap to close.";
    },
    services: ["B2B Lead Generation", "Market Research", "Outbound Sales"]
  },
  {
    bottleneck: "Qualification Failure",
    slug: "qualification-failure",
    analysis: (a) => {
      const hasNoProcess = a["q3"] === 0 || a["q3"] === 1;
      if (hasNoProcess) {
        return "Meetings are happening but proposals are not following — often because the discovery and qualification process is weak or missing. Without a structured approach to understanding fit, need, authority, and budget, your team is investing time in conversations that were never going to convert. A qualification framework and disciplined discovery cadence will move the needle.";
      }
      return "Meetings are converting to proposals at a lower rate than they should. The issue is typically at the discovery stage — insufficient stakeholder mapping, weak gap identification, or poor timing relative to the buying cycle. Long industrial buying cycles require multiple contacts before a proposal is appropriate; the gap is usually in follow-up discipline between meeting and proposal.";
    },
    services: ["Appointment Setting", "Inside Sales", "Pipeline Management"]
  },
  {
    bottleneck: "Conversion Failure",
    slug: "conversion-failure",
    analysis: (a) => {
      const weakProcess = a["q3"] === 0 || a["q3"] === 1;
      if (weakProcess) {
        return "Proposals are being submitted but not converting — and without a formal win/loss process, you may not know why. In industrial B2B, most proposal losses are decided before the document is written: the vendor who mapped all stakeholders, understood the full evaluation criteria, and maintained consistent contact through the buying cycle wins. The gap is usually in the pursuit process, not the proposal itself.";
      }
      return "Proposals are reaching the finish line but not crossing it. The failure mode in industrial B2B is typically incomplete stakeholder coverage — technical, commercial, and financial decision-makers not all engaged — or a mismatch between what the proposal offers and what the evaluation committee is actually scoring. A structured account-based pursuit approach addresses both.";
    },
    services: ["Account-Based Marketing (ABM)", "Sales Outsourcing", "Outbound Sales"]
  },
  {
    bottleneck: "Account Penetration Plateau",
    slug: "account-penetration-plateau",
    analysis: (a) => {
      const noProcess = a["q3"] === 0 || a["q3"] === 1;
      if (noProcess) {
        return "Existing accounts are not growing — and without a structured account management process, wallet share leaks silently to competitors who are simply more present and more systematic. Industrial clients do not always call to ask what else you can offer; you need a proactive outreach program targeting expansion opportunities within each account, supported by CRM tracking and regular commercial review.";
      }
      return "Your existing account base has more revenue potential than you are currently capturing. Account expansion in industrial B2B requires mapping all of the buying units within an account — not just the contact you already know — and engaging them with targeted outreach on specific products, applications, or services they are not yet purchasing from you.";
    },
    services: ["Pipeline Management", "Inside Sales", "Sales Outsourcing"]
  }
];

export function DiagnosisEngine() {
  const { openContactModal } = useContactModal();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isFinished, setIsFinished] = useState(false);

  const handleSelect = (optionIndex: number) => {
    setAnswers(prev => ({ ...prev, [questions[currentStep].id]: optionIndex }));

    setTimeout(() => {
      if (currentStep < questions.length - 1) {
        setCurrentStep(prev => prev + 1);
      } else {
        setIsFinished(true);
      }
    }, 280);
  };

  const getResult = (): Result => {
    const q1Ans = answers["q1"] ?? 0;
    return results[Math.min(q1Ans, results.length - 1)];
  };

  const result = getResult();

  return (
    <div className="w-full max-w-4xl mx-auto py-16 md:py-24 px-6">
      <div className="mb-12">
        <span className="text-eyebrow mb-4 block">SALES DIAGNOSIS</span>
        <h2 className="heading-2 mb-4">Diagnose your pipeline bottleneck.</h2>
        <p className="body-text text-muted-foreground max-w-[560px]">
          Answer 4 questions. Get a specific assessment of where your B2B pipeline is leaking — and what to address first.
        </p>
      </div>

      {!isFinished && (
        <div className="flex gap-2 mb-10">
          {questions.map((_, idx) => (
            <div
              key={idx}
              className={`h-0.5 flex-1 rounded-full transition-colors duration-300 ${idx <= currentStep ? 'bg-primary' : 'bg-border'}`}
            />
          ))}
        </div>
      )}

      <div className="relative min-h-[420px]">
        <AnimatePresence mode="wait">
          {!isFinished ? (
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {String(currentStep + 1).padStart(2, '0')} / {String(questions.length).padStart(2, '0')}
                </span>
              </div>

              <h3 className="text-xl md:text-2xl font-medium mb-8 leading-snug">
                {questions[currentStep].question}
              </h3>

              <div className="flex flex-col gap-3">
                {questions[currentStep].options.map((option, idx) => {
                  const isSelected = answers[questions[currentStep].id] === idx;

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelect(idx)}
                      className={`text-left p-5 rounded-lg border transition-all duration-200 flex items-center justify-between group
                        ${isSelected
                          ? 'border-primary bg-[rgba(212,98,42,0.10)] shadow-[0_4px_12px_rgba(205,62,45,0.12)]'
                          : 'border-border bg-card shadow-[0_1px_4px_rgba(0,0,0,0.04)] hover:border-primary/60 hover:shadow-[0_6px_16px_rgba(0,0,0,0.08)]'
                        }`}
                    >
                      <span className="font-medium text-base pr-4">{option}</span>
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          isSelected ? 'text-primary translate-x-1' : 'text-muted-foreground group-hover:text-primary group-hover:translate-x-1'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0"
            >
              <div className="bg-card border border-border rounded-xl p-8 md:p-10 border-l-2 border-l-primary shadow-[0_4px_16px_rgba(0,0,0,0.08),0_2px_6px_rgba(0,0,0,0.05)]">
                <span className="text-eyebrow mb-3 block">Primary Bottleneck Identified</span>
                <h3 className="text-2xl md:text-3xl font-medium mb-6 text-primary">{result.bottleneck}</h3>
                <p className="body-text text-foreground leading-relaxed mb-8">
                  {result.analysis(answers)}
                </p>

                <div className="mb-8 pt-6 border-t border-border">
                  <span className="text-eyebrow mb-4 block">Relevant Services</span>
                  <div className="flex flex-wrap gap-2">
                    {result.services.map((s) => (
                      <span key={s} className="px-3 py-1.5 rounded bg-[rgba(212,98,42,0.10)] text-xs font-mono text-primary border border-primary/20">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    type="button"
                    onClick={() => openContactModal({ source: "diagnosis", issue: result.slug })}
                    className="btn-primary"
                  >
                    Discuss this with us
                  </button>
                  <button
                    onClick={() => {
                      setAnswers({});
                      setCurrentStep(0);
                      setIsFinished(false);
                    }}
                    className="btn-secondary border-transparent text-muted-foreground hover:text-foreground"
                  >
                    Start over
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
