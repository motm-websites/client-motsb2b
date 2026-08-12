/**
 * CustomCursor — soft red-orange radial glow that follows the cursor on
 * desktop only (hidden on touch / mobile). Uses spring physics for organic feel.
 * Respects prefers-reduced-motion (renders nothing when motion is reduced).
 */
import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const cursorX = useMotionValue(-400);
  const cursorY = useMotionValue(-400);

  // Spring smoothing — stiffness/damping tuned for "weighted" feel
  const springX = useSpring(cursorX, { stiffness: 90, damping: 20, mass: 0.6 });
  const springY = useSpring(cursorY, { stiffness: 90, damping: 20, mass: 0.6 });

  const prefersReduced = useRef(false);
  useEffect(() => {
    prefersReduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced.current) return;

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [cursorX, cursorY]);

  return (
    <motion.div
      aria-hidden="true"
      className="fixed pointer-events-none z-[9996] hidden lg:block"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
        top: 0,
        left: 0,
      }}
    >
      <div
        style={{
          width: "340px",
          height: "340px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(205,62,45,0.065) 0%, rgba(226,108,73,0.03) 45%, transparent 70%)",
          filter: "blur(18px)",
        }}
      />
    </motion.div>
  );
}
