import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

type Question = {
  id: string;
  question: string;
  options: string[];
};

const questions: Question[] = [
  {
    id: "q1",
    question: "Where does your pipeline most often stall?",
    options: [
      "Generating leads in new markets",
      "Converting meetings to proposals",
      "Proposals not converting to orders",
      "Existing accounts not growing"
    ]
  },
  {
    id: "q2",
    question: "How do your best clients currently find you?",
    options: [
      "Personal referrals only",
      "Trade shows & industry events",
      "Outbound reach by our team",
      "We don't know"
    ]
  },
  {
    id: "q3",
    question: "What is your typical deal size?",
    options: [
      "Under Rs.25L",
      "Rs.25L-Rs.2Cr",
      "Rs.2Cr-Rs.20Cr",
      "Above Rs.20Cr"
    ]
  },
  {
    id: "q4",
    question: "How formalised is your B2B sales process?",
    options: [
      "Largely informal, relationship-driven",
      "Some structure but inconsistent",
      "Defined process with gaps",
      "Fully documented and tracked"
    ]
  }
];

export function DiagnosisEngine() {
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
    }, 300);
  };

  const getResult = () => {
    const q1Ans = answers["q1"];
    
    switch(q1Ans) {
      case 0: return { bottleneck: 'Market Access Gap', slug: 'market-access-gap' };
      case 1: return { bottleneck: 'Qualification Failure', slug: 'qualification-failure' };
      case 2: return { bottleneck: 'Conversion Failure', slug: 'conversion-failure' };
      case 3: return { bottleneck: 'Account Penetration Plateau', slug: 'account-penetration-plateau' };
      default: return { bottleneck: 'Process Gap', slug: 'process-gap' };
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-16 md:py-24 px-6">
      <div className="mb-12">
        <h2 className="heading-2 mb-4">Diagnose your sales bottleneck.</h2>
        {!isFinished && (
          <div className="flex gap-2 mb-8">
            {questions.map((_, idx) => (
              <div 
                key={idx} 
                className={`h-1 flex-1 rounded-full ${idx <= currentStep ? 'bg-primary' : 'bg-muted'}`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="relative min-h-[400px]">
        <AnimatePresence mode="wait">
          {!isFinished ? (
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              <h3 className="text-xl md:text-2xl font-medium mb-8">
                {questions[currentStep].question}
              </h3>
              
              <div className="flex flex-col gap-4">
                {questions[currentStep].options.map((option, idx) => {
                  const isSelected = answers[questions[currentStep].id] === idx;
                  
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelect(idx)}
                      className={`text-left p-6 rounded-lg border transition-all duration-200 flex items-center justify-between group
                        ${isSelected 
                          ? 'border-primary bg-[rgba(212,98,42,0.12)]' 
                          : 'border-border bg-card hover:border-primary'
                        }`}
                      data-testid={`option-${currentStep}-${idx}`}
                    >
                      <span className="font-medium text-lg">{option}</span>
                      <ChevronRight className={`w-5 h-5 transition-transform ${isSelected ? 'text-primary translate-x-1' : 'text-muted-foreground group-hover:text-primary group-hover:translate-x-1'}`} />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0"
            >
              <div className="bg-card border border-border border-l-4 border-l-primary rounded-lg p-8 md:p-12">
                <span className="text-eyebrow mb-4 block">Primary Bottleneck</span>
                <h3 className="heading-2 mb-6 text-primary">{getResult().bottleneck}</h3>
                <p className="body-text text-muted-foreground mb-8">
                  Based on your inputs, your pipeline is constrained at this critical juncture. 
                  Addressing this requires a systematic approach rather than ad-hoc tactical changes. 
                  We have mapped out the specific failure points for companies with this profile.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link 
                    href={`/contact?source=diagnosis&issue=${getResult().slug}`}
                    className="btn-primary"
                  >
                    Get a full diagnosis
                  </Link>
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
