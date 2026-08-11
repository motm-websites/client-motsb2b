/**
 * BrandMark — Fixed-height brand-mark container.
 *
 * HEIGHT CONTRACT: The outer div is always h-10 (2.5rem / 40px).
 * This is the exact slot a real logo image will occupy later.
 * When a logo is provided, replace only the inner content with:
 *
 *   <img
 *     src="/images/logo.svg"
 *     alt="MOTSB2B"
 *     className="h-full w-auto object-contain"
 *   />
 *
 * The h-10 container must never change — not when the logo swaps in,
 * not on any viewport, not in any nav state.
 *
 * The `size` prop scales the typographic mark only (not the container).
 * "sm" is used in the footer where a slightly larger typographic weight
 * reads better against the dense footer layout.
 */

interface BrandMarkProps {
  size?: "default" | "lg";
  className?: string;
}

export function BrandMark({ size = "default", className = "" }: BrandMarkProps) {
  const textSize = size === "lg" ? "text-2xl" : "text-xl";

  return (
    <div
      className={`h-10 flex items-center gap-2 shrink-0 ${className}`}
      aria-label="MOTSB2B — B2B Growth & Sales Execution"
    >
      <img
        src="/logo-mark.jpeg"
        alt="MOTSB2B"
        className="h-8 w-auto object-contain"
      />
      <span
        className={`font-sans font-bold ${textSize} tracking-tight leading-none select-none`}
        aria-hidden="true"
      >
        <span className="text-primary">MOTS</span>
        <span className="text-foreground/60 font-light">B2B</span>
      </span>
    </div>
  );
}
