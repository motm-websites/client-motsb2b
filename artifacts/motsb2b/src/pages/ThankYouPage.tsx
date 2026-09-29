import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { SEO } from "@/components/SEO";
import { MaskedHeading } from "@/components/MaskedHeading";

// Destination for the homepage "Reach out & connect" quick contact form only.
export function ThankYouPage() {
  return (
    <>
      <SEO title="Thank You — MOTSB2B" description="Thanks for reaching out to MOTSB2B. We will respond within 48 hours." canonical="/thank-you" />
      <Helmet>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <section className="pt-32 pb-24 px-6 min-h-[70vh] flex items-center">
        <div className="max-w-[860px] mx-auto w-full">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="w-14 h-14 bg-[rgba(205,62,45,0.12)] rounded-full flex items-center justify-center mb-8">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <span className="text-eyebrow mb-4 block">MESSAGE RECEIVED</span>
            <MaskedHeading className="heading-2 mb-6">
              Thank you for{" "}
              <span className="text-gradient-accent">reaching out.</span>
            </MaskedHeading>
            <p className="text-[#3a3a3a] text-base leading-relaxed mb-10 max-w-[52ch]">
              We will review your submission and respond within 48 hours. Expect a direct answer on whether and how we can help — no pitch, no generic proposal.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/" className="btn-primary w-full sm:w-auto text-center">
                Back to home
              </Link>
              <Link href="/services" className="btn-secondary w-full sm:w-auto text-center">
                Explore services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
