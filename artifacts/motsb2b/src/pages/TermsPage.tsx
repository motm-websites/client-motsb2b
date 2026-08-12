import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { MaskedHeading } from "@/components/MaskedHeading";

export function TermsPage() {
  return (
    <>
      <SEO title="Terms of Use — MOTSB2B" description="Terms of use for the MOTSB2B website and services." canonical="/terms" />
      <section className="pt-32 pb-12 px-6 border-b border-border">
        <div className="max-w-[860px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="text-eyebrow mb-4 block">LEGAL</span>
            <MaskedHeading className="heading-2 mb-3">Terms of Use</MaskedHeading>
            <p className="text-[#6b6b6b] text-sm">Last updated: January 2025</p>
          </motion.div>
        </div>
      </section>
      <section className="py-16 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-[860px] mx-auto prose prose-sm text-[#3a3a3a] leading-relaxed"
        >
          {[
            { h: "1. Acceptance of Terms", p: "By accessing or using the MOTSB2B website (motsb2b.com), you agree to be bound by these Terms of Use and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site." },
            { h: "2. Use Licence", p: "Permission is granted to temporarily access the materials (information or software) on MOTSB2B's website for personal, non-commercial transitory viewing only. This is the grant of a licence, not a transfer of title, and under this licence you may not: modify or copy the materials; use the materials for any commercial purpose; attempt to decompile or reverse engineer any software contained on MOTSB2B's website; remove any copyright or other proprietary notations from the materials; or transfer the materials to another person or 'mirror' the materials on any other server." },
            { h: "3. Disclaimer", p: "The materials on MOTSB2B's website are provided on an 'as is' basis. MOTSB2B makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights." },
            { h: "4. Limitations", p: "In no event shall MOTSB2B or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on MOTSB2B's website, even if MOTSB2B or a MOTSB2B authorised representative has been notified orally or in writing of the possibility of such damage." },
            { h: "5. Accuracy of Materials", p: "The materials appearing on MOTSB2B's website could include technical, typographical, or photographic errors. MOTSB2B does not warrant that any of the materials on its website are accurate, complete or current. MOTSB2B may make changes to the materials contained on its website at any time without notice." },
            { h: "6. Governing Law", p: "These terms and conditions are governed by and construed in accordance with the laws of India and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location." },
          ].map((section, i) => (
            <div key={i} className="mb-8">
              <h2 className="text-foreground font-semibold text-lg mb-3">{section.h}</h2>
              <p>{section.p}</p>
            </div>
          ))}
          <div className="mt-10 pt-8 border-t border-border">
            <p className="text-[#9a9a9a] text-xs">MOTSB2B is a brand under MOTM Technologies Pvt Ltd. Registered in India. Wagholi, Pune – 412207.</p>
          </div>
        </motion.div>
      </section>
    </>
  );
}
