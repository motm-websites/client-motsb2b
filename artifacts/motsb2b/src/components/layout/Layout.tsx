import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground font-body">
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
