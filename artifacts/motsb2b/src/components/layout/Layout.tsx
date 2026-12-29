import { ReactNode } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { CalendarDays } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[100] h-[3px] origin-left pointer-events-none"
      style={{
        scaleX,
        background: "linear-gradient(90deg, #cd3e2d 0%, #e26c49 55%, #ff8c38 100%)",
      }}
    />
  );
}

const FLOATING_LINKS = [
  {
    href: "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ1Fq49IiWrB2ZS85tokKUW_Oi3rFPPiUUDj_5A52HiZXbANmo6XOVlvIPh_cxtjQOrwFFqvKHX3",
    label: "Book a Call",
    icon: CalendarDays,
    color: "bg-[#cd3e2d]",
  },
  {
    href: "https://wa.me/918885831688",
    label: "Chat on WhatsApp",
    icon: FaWhatsapp,
    color: "bg-[#0f8043]",
  },
];

function FloatingButtons() {
  return (
    <div className="fixed bottom-5 right-4 md:right-6 z-40 flex flex-col items-end gap-3">
      {FLOATING_LINKS.map(({ href, label, icon: Icon, color }) => (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`group flex h-12 items-center rounded-full px-3.5 text-sm font-semibold text-white shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground ${color}`}
        >
          <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 ease-out motion-reduce:transition-none group-hover:max-w-40 group-hover:pl-2 group-hover:opacity-100 group-focus-visible:max-w-40 group-focus-visible:pl-2 group-focus-visible:opacity-100">
            {label}
          </span>
        </a>
      ))}
    </div>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground font-body">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1 flex flex-col pt-20">
        {children}
      </main>
      <Footer />
      <FloatingButtons />

      {/* Scroll-edge fade — fixed viewport overlay that softly dissolves content at the bottom edge */}
      <div
        aria-hidden="true"
        className="fixed bottom-0 inset-x-0 pointer-events-none"
        style={{
          height: "72px",
          zIndex: 28,
          background: "linear-gradient(to top, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.18) 55%, transparent 100%)",
        }}
      />
    </div>
  );
}
