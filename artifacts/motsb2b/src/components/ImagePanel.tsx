import { useState } from "react";
import type { ImageEntry } from "@/data/images";

interface ImagePanelProps {
  entry: ImageEntry;
  className?: string;
  /** Tailwind aspect/size class — e.g. "aspect-video", "aspect-[3/1]", "h-full w-full" */
  aspectClass?: string;
  /** img loading strategy — hero slots should pass "eager"; all others default to "lazy" */
  loading?: "lazy" | "eager";
  /** CSS object-fit value */
  objectFit?: "cover" | "contain";
}

/**
 * Renders a real image (from entry.path) with a themed gradient fallback
 * panel that shows when the file does not exist or fails to load.
 *
 * The gradient backdrop is ALWAYS rendered as the base layer, so the
 * component is never visually broken regardless of image availability.
 *
 * Swapping from fallback to real image requires only placing the file at
 * public/images/<filename> — no code changes needed.
 */
export function ImagePanel({
  entry,
  className = "",
  aspectClass = "aspect-video",
  loading = "lazy",
  objectFit = "cover",
}: ImagePanelProps) {
  const [imgError, setImgError] = useState(false);

  // Defensive fallback: PSEO-generated entries can occasionally end up
  // malformed (e.g. missing `gradient`), so avoid indexing into undefined.
  const gradient = entry?.gradient ?? ["#0B1420", "#141C28"];

  return (
    <div
      className={`relative overflow-hidden ${aspectClass} ${className}`}
      aria-label={entry?.alt}
      role="img"
    >
      {/* ── Layer 1: Themed gradient backdrop (always visible) ── */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, ${gradient[0]} 0%, ${gradient[1]} 100%)`,
        }}
      />

      {/* ── Layer 2: Blueprint grid overlay ── */}
      <div
        className="absolute inset-0"
        style={{
          opacity: 0.07,
          backgroundSize: "32px 32px",
          backgroundImage: [
            "linear-gradient(to right, rgba(205,62,45,0.5) 1px, transparent 1px)",
            "linear-gradient(to bottom, rgba(205,62,45,0.5) 1px, transparent 1px)",
          ].join(", "),
        }}
      />

      {/* ── Layer 3: Film grain ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.04,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
        }}
      />

      {/* ── Layer 4: Real image (overlays fallback when file is present) ── */}
      {!imgError && entry?.path && (
        <img
          src={entry.path}
          alt={entry.alt}
          loading={loading}
          decoding="async"
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full"
          style={{ objectFit }}
        />
      )}

      {/* ── Layer 5: Corner label (fallback state only) ── */}
      {(imgError || !entry?.path) && entry?.label && (
        <div className="absolute bottom-3 left-3 z-10">
          <span
            className="font-mono text-[10px] tracking-[0.15em] uppercase px-2.5 py-1 rounded border"
            style={{
              color: "rgba(205,62,45,0.9)",
              borderColor: "rgba(205,62,45,0.3)",
              backgroundColor: "rgba(0,0,0,0.45)",
              backdropFilter: "blur(4px)",
            }}
          >
            {entry.label}
          </span>
        </div>
      )}

      {/* ── Layer 6: Edge vignette ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.4) 100%)",
        }}
      />
    </div>
  );
}
