import { useEffect, useRef, useState } from "react";
import { ImagePanel } from "@/components/ImagePanel";
import type { ImageEntry } from "@/data/images";

interface HeroBackgroundProps {
  posterEntry: ImageEntry;
  /**
   * Optional array of /public/*.mp4 paths.
   * If present and the user/device supports video, clips play in sequence
   * with a 0.8s crossfade every ~5 s.
   * On mobile (< 768 px) and prefers-reduced-motion, video is suppressed
   * and only the poster renders.
   */
  clips?: string[];
}

/**
 * Full-bleed hero background layer.
 *
 * Stacking order (bottom → top):
 *   1. Themed gradient fallback (ImagePanel) — always rendered
 *   2. <video> crossfade — when clips are available + device supports it
 *   3. Dark overlay for text legibility
 *
 * The outer hero <section> is `position: relative` so this sits underneath
 * the blueprint-grid, scan-line, and content layers.
 */
export function HeroBackground({ posterEntry, clips = [] }: HeroBackgroundProps) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [clipIdx, setClipIdx] = useState(0);
  const [opacity, setOpacity] = useState(1);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(prefersReduced.matches);
    setIsMobile(window.innerWidth < 768);

    const handleReduced = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    prefersReduced.addEventListener("change", handleReduced);
    return () => prefersReduced.removeEventListener("change", handleReduced);
  }, []);

  const showVideo = clips.length > 0 && !reducedMotion && !isMobile;

  // Cycle clips with 0.8 s crossfade every 5 s
  useEffect(() => {
    if (!showVideo || clips.length <= 1) return;
    const timer = setInterval(() => {
      setOpacity(0);
      setTimeout(() => {
        setClipIdx((i) => (i + 1) % clips.length);
        setOpacity(1);
      }, 800);
    }, 5000);
    return () => clearInterval(timer);
  }, [showVideo, clips.length]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Poster / fallback — always the base */}
      <ImagePanel
        entry={posterEntry}
        aspectClass="absolute inset-0 w-full h-full"
        loading="eager"
        className="rounded-none"
      />

      {/* Video overlay when clips are available */}
      {showVideo && (
        <video
          ref={videoRef}
          key={clips[clipIdx]}
          autoPlay
          muted
          loop={clips.length === 1}
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            opacity,
            transition: "opacity 0.8s ease",
          }}
        >
          <source src={clips[clipIdx]} type="video/mp4" />
        </video>
      )}

      {/* Gradient scrim — left panel is solid enough for dark text; right side opens up so the image reads strongly */}
      <div className="absolute inset-0 bg-gradient-to-r from-background/94 via-background/60 to-background/10" />
      {/* Bottom fade — anchors the section edge cleanly */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background/60 to-transparent" />
    </div>
  );
}
