import { motion } from "framer-motion";
import { ImagePanel } from "@/components/ImagePanel";
import { images } from "@/data/images";
import { SEO } from "@/components/SEO";
import { useContactModal } from "@/hooks/useContactModal";

const services = [
  {
    imageId: "service-b2b-lead-gen",
    title: "B2B Lead Generation",
    subhead: "Qualified opportunities, not just contact lists.",
    body: "Identify the right industries, companies, and decision-makers based on a precise ICP. Execute targeted, multi-channel outreach to generate qualified pipeline — measured in meetings and opportunities, not raw lead volume.",
    activities: [
      "ICP definition and account universe build",
      "Decision-maker identification and mapping",
      "Multi-channel outreach execution",
      "Lead qualification and handoff",
      "Weekly pipeline reporting",
    ],
  },
  {
    imageId: "service-appointment-setting",
    title: "Appointment Setting",
    subhead: "Qualified conversations with relevant decision-makers.",
    body: "Convert targeted outreach into scheduled meetings with procurement heads, plant managers, and business owners. We manage the full cycle from first contact to confirmed appointment — with context, not cold scripts.",
    activities: [
      "Stakeholder identification and prioritisation",
      "Personalised outreach and follow-up cadences",
      "Objection handling and qualification",
      "Calendar coordination and pre-meeting briefing",
      "Show-rate tracking and rescheduling management",
    ],
  },
  {
    imageId: "service-abm",
    title: "Account-Based Marketing (ABM)",
    subhead: "Precision targeting of high-value named accounts.",
    body: "Build and execute ABM programs targeting specific named accounts, decision-making units, and enterprise prospects. Every touchpoint is account-specific, stakeholder-relevant, and brand-aligned — no spray-and-pray. Proven in enterprise and premium-segment automation and manufacturing engagements.",
    activities: [
      "Named account selection and tiering",
      "Decision-making unit mapping (C-suite, engineering, procurement)",
      "Account-specific messaging and outreach",
      "Multi-stakeholder engagement sequences",
      "Account penetration and engagement tracking",
    ],
  },
  {
    imageId: "service-demand-gen",
    title: "Demand Generation",
    subhead: "Build market awareness before the RFQ lands.",
    body: "Create structured demand through multi-channel engagement — establishing MOTSB2B clients as known, credible vendors before a prospect is ready to buy. Industrial buying decisions are rarely impulse; familiarity and consistent presence drive shortlisting.",
    activities: [
      "Market visibility and awareness programs",
      "Consistent multi-channel stakeholder communication",
      "Event and trade show pipeline integration",
      "Content-supported outreach sequences",
      "Brand positioning in target accounts",
    ],
  },
  {
    imageId: "service-sales-outsourcing",
    title: "Sales Outsourcing",
    subhead: "A fully executed sales function — without the overhead.",
    body: "End-to-end sales execution as an extension of your internal team. We cover prospecting, outreach, follow-up, qualification, and pipeline management — with full accountability for outcomes, not just activities. Reduces founder and owner involvement in routine sales conversations.",
    activities: [
      "Full-cycle outbound sales execution",
      "CRM setup and pipeline management",
      "KPI definition and performance tracking",
      "Weekly pipeline reviews and dashboards",
      "Continuous optimisation based on outcomes",
    ],
  },
  {
    imageId: "service-sdr-outsourcing",
    title: "SDR / BDR Outsourcing",
    subhead: "Specialist outbound capacity without the ramp time.",
    body: "Deploy trained SDR and BDR resources for outbound prospecting, decision-maker engagement, and pipeline development. Faster to deploy than a hire, accountable for pipeline metrics, and calibrated to your specific ICP and sales motion.",
    activities: [
      "SDR/BDR resource deployment",
      "Outbound prospecting and outreach",
      "Decision-maker engagement and qualification",
      "CRM data hygiene and pipeline tracking",
      "Ramp management and performance review",
    ],
  },
  {
    imageId: "service-inside-sales",
    title: "Inside Sales",
    subhead: "Structured inside-sales execution across all channels.",
    body: "Run disciplined inside-sales operations covering calling, email, LinkedIn, WhatsApp, and CRM management. Built for industrial buying cycles that require seven or more touchpoints per prospect and months of consistent follow-up.",
    activities: [
      "Multi-channel outreach: calling, email, LinkedIn, WhatsApp",
      "7+ touchpoint cadence management per prospect",
      "Qualification and discovery conversations",
      "CRM entry and pipeline progression",
      "Escalation to field visits where appropriate",
    ],
  },
  {
    imageId: "service-market-research",
    title: "Market Research",
    subhead: "Know exactly who to target and why.",
    body: "Systematic research to identify qualified accounts, importers, OEMs, Tier-1 suppliers, and relevant decision-makers in target markets — domestic and international. The foundation of any effective B2B pipeline — without it, outreach is guesswork.",
    activities: [
      "Market and segment mapping",
      "Account identification and profiling",
      "International importer and OEM identification",
      "Decision-maker research and verification",
      "Addressable market sizing",
    ],
  },
  {
    imageId: "service-outbound-sales",
    title: "Outbound Sales",
    subhead: "Proactive, persistent, and disciplined outreach.",
    body: "Execute structured outbound across multiple channels with consistent cadences and the follow-up discipline that industrial sales demands. Most deals are won on the fifth, sixth, or seventh contact — not the first.",
    activities: [
      "Multi-channel outbound strategy",
      "Disciplined follow-up cadences",
      "7+ touchpoints per prospect where required",
      "Response handling and conversation management",
      "Outcome tracking and pipeline qualification",
    ],
  },
  {
    imageId: "service-pipeline-mgmt",
    title: "Pipeline Management",
    subhead: "Visibility, accountability, and predictability.",
    body: "CRM implementation, opportunity-stage tracking, pipeline reporting, and weekly dashboards. Growth cannot be managed without being measured — we install the infrastructure that makes your pipeline visible and your forecasts reliable.",
    activities: [
      "CRM implementation and configuration",
      "Opportunity-stage tracking and hygiene",
      "Weekly pipeline dashboards and KPI reports",
      "KPI definition and accountability",
      "Review cadence and continuous optimisation",
    ],
  },
];

export function Services() {
  const { openContactModal } = useContactModal();
  return (
    <div className="w-full">
      <SEO
        title="B2B Growth Services — Pipeline, ICP & Sales Execution"
        description="10 specialist B2B services for Indian engineering and manufacturing companies — ICP targeting, pipeline architecture, outbound execution, account management, and export market access."
        canonical="/services"
      />
      {/* Header */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-eyebrow mb-6 block"
          >
            OUR SERVICES
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="heading-1 mb-8"
          >
            The full B2B pipeline stack.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="body-text text-muted-foreground max-w-[640px]"
          >
            From the first account list to a fully managed pipeline — every component of structured B2B growth execution, available individually or as an integrated program.
          </motion.p>
        </div>
      </section>

      {/* Services — Alternating Editorial */}
      <section className="px-6 pb-8">
        <div className="max-w-7xl mx-auto divide-y divide-border">
          {services.map((service, idx) => (
            <div key={idx} className="py-16 md:py-24">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 lg:gap-24 items-center">

                {/* ── Image ── */}
                <motion.div
                  className={idx % 2 === 1 ? "md:order-2" : ""}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Shadow wrapper — keeps shadow visible outside overflow-hidden boundary */}
                  <div className="rounded-2xl shadow-[0_14px_48px_rgba(0,0,0,0.14),0_3px_12px_rgba(0,0,0,0.07)]">
                    <ImagePanel
                      entry={images[service.imageId]}
                      aspectClass="aspect-[4/3]"
                      className="rounded-2xl"
                    />
                  </div>
                </motion.div>

                {/* ── Content ── */}
                <motion.div
                  className={idx % 2 === 1 ? "md:order-1" : ""}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                >
                  {/* Large display number */}
                  <div className="mb-1 leading-none select-none">
                    <span
                      className="font-mono font-black leading-none"
                      style={{
                        fontSize: "clamp(4rem, 7vw, 6.5rem)",
                        backgroundImage: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        opacity: 0.82,
                      }}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h2
                    className="font-bold font-sans text-foreground mb-3 leading-tight tracking-tight"
                    style={{ fontSize: "clamp(1.75rem, 2.8vw, 2.25rem)" }}
                  >
                    {service.title}
                  </h2>

                  <p className="text-primary font-semibold text-[0.9375rem] mb-5 leading-snug">
                    {service.subhead}
                  </p>

                  <p className="text-muted-foreground text-[0.9375rem] leading-relaxed mb-8 max-w-[52ch]">
                    {service.body}
                  </p>

                  {/* Key Activities */}
                  <div>
                    <span className="text-eyebrow mb-4 block">Key Activities</span>
                    <ul className="flex flex-col gap-[10px]">
                      {service.activities.map((item, i) => (
                        <li key={i} className="flex gap-3 items-start">
                          {/* Gradient dot marker */}
                          <span
                            className="shrink-0 rounded-full mt-[7px]"
                            style={{
                              width: "6px",
                              height: "6px",
                              background: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)",
                            }}
                          />
                          <span className="text-sm text-foreground leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>

              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Operating Model */}
      <section className="py-16 px-6 bg-[#f8f8f8] border-y border-border">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-eyebrow mb-4 block">HOW WE ENGAGE</span>
            <p className="text-lg md:text-xl font-medium text-foreground leading-relaxed max-w-3xl">
              Services are available individually or as a combined program. Most clients begin with a defined scope — a specific market, a target segment, an outbound motion — and scale from there once the system is producing qualified pipeline. A retainer plus commission model is available for clients where aligning incentives directly to revenue outcomes makes sense.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 px-6 bg-background">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="text-eyebrow mb-4 block">ENGAGEMENT MODEL</span>
            <h2 className="heading-2">How engagements are structured.</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Retainer model */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
              className="card-base p-8 md:p-10 flex flex-col"
            >
              <span className="text-eyebrow mb-4 block">RETAINER MODEL</span>
              <div className="mb-6">
                <p className="text-foreground font-semibold text-xl mb-1">Custom engagement pricing</p>
                <p className="text-muted-foreground text-sm">Scope and engagement structure discussed directly — no published figures.</p>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                A retainer covers a cross-functional team — not a single individual. Scope, resources, and complexity determine the engagement structure and investment level.
              </p>
              <div className="mt-auto pt-6 border-t border-border">
                <span className="text-eyebrow mb-3 block">What the retainer funds</span>
                <ul className="flex flex-col gap-2">
                  {[
                    "Researchers and market intelligence",
                    "Tele-sales resources",
                    "Email marketers",
                    "LinkedIn specialists",
                    "Campaign coordinators",
                    "Supervisors and management oversight",
                    "Reporting systems and dashboards",
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <span className="shrink-0 rounded-full" style={{ width: "6px", height: "6px", marginTop: "7px", flexShrink: 0, background: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)" }} />
                      <span className="text-sm text-foreground leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Retainer + Commission model */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="card-base p-8 md:p-10 flex flex-col border-primary/30"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-eyebrow block">RETAINER + COMMISSION</span>
                <span className="text-xs font-mono text-primary bg-[rgba(205,62,45,0.10)] border border-primary/20 px-2 py-1 rounded">Available</span>
              </div>
              <div className="mb-6">
                <span className="text-xl font-semibold font-sans text-foreground">Fixed retainer</span>
                <span className="text-muted-foreground text-sm block mt-1">+ commission tied to revenue outcomes</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                The fixed monthly retainer funds execution, systems, and manpower. The commission component aligns MOTSB2B with the client's revenue objectives — balancing commitment from both parties and encouraging long-term collaboration.
              </p>
              <div className="mt-auto pt-6 border-t border-border">
                <span className="text-eyebrow mb-3 block">Best suited for</span>
                <ul className="flex flex-col gap-2">
                  {[
                    "Clients with clear revenue targets and defined sales cycles",
                    "Engagements where pipeline value is trackable and attributable",
                    "Long-term growth partnerships rather than one-off campaigns",
                    "Situations where aligning incentives on both sides drives commitment",
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <span className="shrink-0 rounded-full" style={{ width: "6px", height: "6px", marginTop: "7px", flexShrink: 0, background: "linear-gradient(135deg, #cd3e2d 30%, #e26c49 70%)" }} />
                      <span className="text-sm text-foreground leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Pricing context note */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="p-6 rounded-xl border border-border bg-card"
          >
            <span className="text-eyebrow mb-3 block">A NOTE ON HOW INDUSTRIAL BUSINESSES THINK ABOUT THIS</span>
            <p className="text-sm text-foreground leading-relaxed max-w-3xl">
              Many industrial businesses are accustomed to paying only on order receipt — a commission-only model. We do not operate that way, and we are direct about it. Business development creates value long before revenue is visible: market research, stakeholder mapping, outreach, multi-touch follow-up, and pipeline building all happen weeks or months before a conversion. A retainer funds that execution. We focus on education and trust-building as essential parts of the engagement process — and we are transparent about what each investment covers.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-[#f8f8f8] border-t border-border">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="heading-2 mb-6">Discuss your pipeline constraints.</h2>
            <p className="body-text text-muted-foreground mb-10 max-w-[480px] mx-auto">
              Tell us where your pipeline is stalling. We will be direct about which services apply and what a realistic engagement looks like for your business.
            </p>
            <button type="button" onClick={() => openContactModal()} className="btn-primary">
              Get Your B2B Growth Plan
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
