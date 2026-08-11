import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [source, setSource] = useState<string | null>(null);
  const [issue, setIssue] = useState<string | null>(null);
  const [issueLabel, setIssueLabel] = useState<string>("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sourceParam = params.get("source");
    const issueParam = params.get("issue");
    
    if (sourceParam === "diagnosis" && issueParam) {
      setSource(sourceParam);
      setIssue(issueParam);
      
      const labels: Record<string, string> = {
        'market-access-gap': 'Market Access Gap',
        'qualification-failure': 'Qualification Failure',
        'conversion-failure': 'Conversion Failure',
        'account-penetration-plateau': 'Account Penetration Plateau',
        'process-gap': 'Process Gap'
      };
      
      setIssueLabel(labels[issueParam] || 'Process Gap');
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full">
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 md:mb-24">
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-eyebrow mb-6 block"
            >
              CONTACT
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="heading-1 mb-8"
            >
              Start a conversation.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="body-text text-muted-foreground"
            >
              Tell us where you are, where you want to be. We will be direct about whether and how we can help.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-7"
            >
              {source === 'diagnosis' && (
                <div className="mb-8 p-4 bg-[rgba(212,98,42,0.12)] border border-primary/20 rounded-lg flex items-start gap-4">
                  <div className="text-primary mt-1">•</div>
                  <div>
                    <span className="text-xs font-mono text-primary uppercase block mb-1">Diagnosis Result</span>
                    <span className="text-foreground font-medium">Based on your diagnosis: {issueLabel}</span>
                  </div>
                </div>
              )}

              {submitted ? (
                <div className="bg-card border border-border rounded-lg p-12 text-center">
                  <div className="w-16 h-16 bg-[rgba(212,98,42,0.12)] rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-medium mb-4">Message received.</h3>
                  <p className="body-text text-muted-foreground mx-auto">
                    We will review your submission and respond within 48 hours to schedule a conversation.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="text-sm font-medium text-foreground">Name</label>
                      <input 
                        type="text" 
                        id="name" 
                        required 
                        className="bg-background border border-input rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all"
                        placeholder="Your name"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="company" className="text-sm font-medium text-foreground">Company</label>
                      <input 
                        type="text" 
                        id="company" 
                        required 
                        className="bg-background border border-input rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all"
                        placeholder="Company name"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="industry" className="text-sm font-medium text-foreground">Industry</label>
                    <select 
                      id="industry" 
                      required 
                      defaultValue=""
                      className="bg-background border border-input rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all appearance-none"
                    >
                      <option value="" disabled>Select an industry...</option>
                      <option value="Precision Manufacturing">Precision Manufacturing</option>
                      <option value="Process Industries">Process Industries</option>
                      <option value="Industrial Automation">Industrial Automation</option>
                      <option value="EPC & Contracting">EPC & Contracting</option>
                      <option value="Capital Equipment">Capital Equipment</option>
                      <option value="Industrial Services">Industrial Services</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="revenue" className="text-sm font-medium text-foreground">Revenue range</label>
                    <select 
                      id="revenue" 
                      required 
                      defaultValue=""
                      className="bg-background border border-input rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all appearance-none"
                    >
                      <option value="" disabled>Select a range...</option>
                      <option value="Under Rs.10Cr">Under Rs.10Cr</option>
                      <option value="Rs.10-50Cr">Rs.10-50Cr</option>
                      <option value="Rs.50-200Cr">Rs.50-200Cr</option>
                      <option value="Above Rs.200Cr">Above Rs.200Cr</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="challenge" className="text-sm font-medium text-foreground">Primary challenge</label>
                    <textarea 
                      id="challenge" 
                      required 
                      rows={5}
                      className="bg-background border border-input rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring transition-all resize-y"
                      placeholder="What is the core sales or pipeline challenge you are trying to solve?"
                    ></textarea>
                  </div>

                  <input type="hidden" name="source" value={source || ''} />
                  <input type="hidden" name="issue" value={issue || ''} />

                  <div className="mt-4">
                    <button type="submit" className="btn-primary w-full md:w-auto">
                      Submit request
                    </button>
                    <p className="text-xs text-muted-foreground mt-4">
                      No pitch. Direct assessment of your situation within 48 hours.
                    </p>
                  </div>
                </form>
              )}
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="lg:col-span-5"
            >
              <div className="card-base p-8 md:p-10 sticky top-32">
                <h3 className="text-xl font-medium mb-8 pb-8 border-b border-border">What to expect</h3>
                
                <ul className="flex flex-col gap-6 mb-12">
                  <li className="flex gap-4">
                    <span className="font-mono text-primary text-sm mt-0.5">01</span>
                    <span className="body-text text-sm">A structured 45-minute conversation, not a sales call.</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="font-mono text-primary text-sm mt-0.5">02</span>
                    <span className="body-text text-sm">Direct feedback on whether our approach fits your situation.</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="font-mono text-primary text-sm mt-0.5">03</span>
                    <span className="body-text text-sm">If it is not the right fit, we will tell you plainly.</span>
                  </li>
                </ul>

                <div className="flex flex-col gap-8 pt-8 border-t border-border">
                  <div>
                    <span className="text-eyebrow block mb-2">EMAIL</span>
                    <a href="mailto:hello@motsb2b.com" className="text-foreground hover:text-primary transition-colors font-medium">
                      hello@motsb2b.com
                    </a>
                  </div>
                  
                  <div>
                    <span className="text-eyebrow block mb-2">LOCATIONS</span>
                    <p className="text-foreground font-medium">Mumbai · Pune · Delhi NCR</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
