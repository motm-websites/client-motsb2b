/**
 * MagneticWrapper — makes a button drift 25% toward the cursor on hover.
 * Wraps any inline CTA with spring-physics magnetic attraction.
 * Desktop-only; on touch devices the drift doesn't apply (no mousemove).
 * Respects prefers-reduced-motion (zero drift if set).
 */
import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface Props {
  children: ReactNode;
  /** Fraction of cursor-to-center offset to apply. Default 0.25 (25%). */
  strength?: number;
  className?: string;
}

export function MagneticWrapper({ children, strength = 0.25, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  // Use raw MotionValues so spring stays in sync when mouse leaves
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 160, damping: 18, mass: 0.55 });
  const y = useSpring(rawY, { stiffness: 160, damping: 18, mass: 0.55 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    rawX.set((e.clientX - cx) * strength);
    rawY.set((e.clientY - cy) * strength);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x, y, display: "inline-flex" }}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  );
}
