import type { ImageEntry } from "@/data/images";

interface ImagePanelProps {
  entry: ImageEntry;
  className?: string;
  /** Tailwind aspect-ratio class, e.g. "aspect-video" or "aspect-[4/3]" */
  aspectClass?: string;
}

/**
 * Renders a themed gradient fallback panel.
 * Once real images are placed at entry.path, swap this for a standard <img> element.
 */
export function ImagePanel({ entry, className = "", aspectClass = "aspect-video" }: ImagePanelProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl ${aspectClass} ${className}`}
      aria-label={entry.alt}
      role="img"
    >
      {/* Base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, ${entry.gradient[0]} 0%, ${entry.gradient[1]} 100%)`,
        }}
      />

      {/* Blueprint grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundSize: "32px 32px",
          backgroundImage: `
            linear-gradient(to right, rgba(205,62,45,0.6) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(205,62,45,0.6) 1px, transparent 1px)
          `,
        }}
      />

      {/* Film grain */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />

      {/* Corner label */}
      {entry.label && (
        <div className="absolute bottom-3 left-3">
          <span
            className="font-mono text-[10px] tracking-[0.15em] uppercase px-2.5 py-1 rounded border"
            style={{
              color: "rgba(205,62,45,0.9)",
              borderColor: "rgba(205,62,45,0.3)",
              backgroundColor: "rgba(0,0,0,0.4)",
              backdropFilter: "blur(4px)",
            }}
          >
            {entry.label}
          </span>
        </div>
      )}

      {/* Subtle vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.4) 100%)",
        }}
      />
    </div>
  );
}
