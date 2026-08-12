import { SEO } from "@/components/SEO";
import { motion } from "framer-motion";
import { MaskedHeading } from "@/components/MaskedHeading";

export function PrivacyPage() {
  return (
    <>
      <SEO title="Privacy Policy — MOTSB2B" description="Privacy policy for the MOTSB2B website." canonical="/privacy" />
      <section className="pt-32 pb-12 px-6 border-b border-border">
        <div className="max-w-[860px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="text-eyebrow mb-4 block">LEGAL</span>
            <MaskedHeading className="heading-2 mb-3">Privacy Policy</MaskedHeading>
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
          className="max-w-[860px] mx-auto text-[#3a3a3a] leading-relaxed"
        >
          {[
            { h: "1. Information We Collect", p: "We collect information you provide directly to us when you submit a contact or inquiry form — including your name, email address, company name, and any details you choose to share about your business challenge. We do not collect sensitive personal information." },
            { h: "2. How We Use Your Information", p: "We use the information you provide to respond to your inquiry, assess your business situation and determine whether our services may be a fit, and communicate with you about B2B pipeline and sales execution topics relevant to your sector. We do not sell, rent, or share your information with third parties for marketing purposes." },
            { h: "3. Data Retention", p: "We retain your information for as long as necessary to fulfil the purposes outlined in this policy, or as required by law. Inquiry data is typically retained for 24 months from the date of initial contact. You may request deletion of your data at any time by contacting us at hello@motm.tech." },
            { h: "4. Cookies", p: "Our website may use cookies and similar tracking technologies to improve your browsing experience, analyse site traffic, and understand how our content is used. You can control the use of cookies at the individual browser level. If you reject cookies, you may still use our site, though your ability to use some features may be limited." },
            { h: "5. Security", p: "We take reasonable measures to protect the information you provide from loss, theft, misuse, and unauthorised access. However, no internet transmission is completely secure, and we cannot guarantee absolute security of your information." },
            { h: "6. Your Rights", p: "You have the right to access, correct, or delete your personal information held by us. To exercise these rights, contact us at hello@motm.tech. We will respond to your request within 30 days." },
            { h: "7. Contact", p: "Questions about this Privacy Policy should be directed to MOTM Technologies Pvt Ltd at hello@motm.tech, or by post to: First Floor, Beside Mahindra Showroom, Reality Warehousing Pvt Ltd, Gat No.-1337/1, Pune-Nagar Road, Wagholi, Pune – 412207, India." },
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
