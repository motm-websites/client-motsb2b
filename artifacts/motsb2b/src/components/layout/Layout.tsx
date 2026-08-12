import { ReactNode } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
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

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground font-body">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1 flex flex-col pt-20">
        {children}
      </main>
      <Footer />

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
