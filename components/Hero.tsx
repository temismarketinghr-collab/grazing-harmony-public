"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useIsMobile } from "@/lib/useIsMobile";
import HeroVideo from "./hero/HeroVideo";
import HeroSequence from "./hero/HeroSequence";
import { HERO_VH, OVERLAYS, type Overlay } from "./hero/heroConfig";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const isMobile = useIsMobile();

  // QA override: ?hero=seq forces the canvas image-sequence, ?hero=video forces
  // the mp4. Lets us exercise either path on any device (incl. a real iPhone).
  // Read after mount so SSR and first client render agree (no hydration mismatch).
  const [forced, setForced] = useState<"seq" | "video" | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("hero");
    if (p === "seq" || p === "video") setForced(p);
    setMounted(true);
  }, []);

  const useSequence =
    forced === "seq" ? true : forced === "video" ? false : isMobile;

  // Drives the text overlays. Reads the same scroll range the media is synced to.
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Top scroll cue, gone by 7%.
  const cueOpacity = useTransform(scrollYProgress, [0, 0.07], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative bg-cream"
      style={{ height: `${HERO_VH}vh` }}
      aria-label="Grazing Harmony, a cinematic introduction"
    >
      {/* Sticky stage — holds the cinematic frame in view while the section scrolls. */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-cream">
        {/* Media: mp4 scrub on desktop, canvas frame-sequence on mobile. */}
        <div className="absolute inset-0 bg-cream">
          {!mounted || (forced === null && isMobile === null) ? null : useSequence ? (
            <HeroSequence containerRef={containerRef} />
          ) : (
            <HeroVideo containerRef={containerRef} />
          )}
        </div>

        {/* Soft cream vignette to seat the type and blend frame edges into the bg. */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 90% at 50% 50%, rgba(245,240,232,0) 38%, rgba(245,240,232,0.55) 100%)",
          }}
        />

        {/* Text overlays */}
        <div className="pointer-events-none absolute inset-0">
          {OVERLAYS.map((o) => (
            <HeroOverlay
              key={o.id}
              overlay={o}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>

        {/* Scroll cue */}
        <motion.div
          style={{ opacity: cueOpacity }}
          className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-center"
        >
          <span className="block font-body text-[0.65rem] uppercase tracking-wide2 text-charcoal/55">
            Scroll
          </span>
          <span className="mx-auto mt-3 block h-10 w-px bg-charcoal/35" />
        </motion.div>
      </div>
    </section>
  );
}

function HeroOverlay({
  overlay,
  scrollYProgress,
}: {
  overlay: Overlay;
  scrollYProgress: MotionValue<number>;
}) {
  const [a, b, c, d] = overlay.range;
  const opacity = useTransform(scrollYProgress, [a, b, c, d], [0, 1, 1, 0]);
  // Drift up gently as it crosses the screen.
  const y = useTransform(scrollYProgress, [a, d], [34, -34]);
  const scale = useTransform(scrollYProgress, [a, b, d], [0.97, 1, 1.02]);

  return (
    <motion.div
      style={{ opacity, y, scale }}
      className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
    >
      {overlay.kicker && (
        <span className="mb-5 font-body text-xs uppercase tracking-wide2 text-honey">
          {overlay.kicker}
        </span>
      )}
      <h2 className="max-w-4xl font-display text-4xl font-light leading-[1.05] text-charcoal sm:text-6xl md:text-7xl lg:text-8xl">
        {overlay.line}
      </h2>

      {overlay.cta && (
        <a
          href="#collection"
          className="pointer-events-auto mt-10 inline-flex items-center gap-3 rounded-full border border-burgundy/70 bg-burgundy px-9 py-4 font-body text-xs uppercase tracking-luxe text-cream transition-all duration-300 hover:bg-burgundy/90 hover:shadow-burgundy"
        >
          Explore the Collection
          <span aria-hidden="true">→</span>
        </a>
      )}
    </motion.div>
  );
}
