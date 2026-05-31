"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Desktop scroll-synced hero video.
 *
 * The video never plays on its own — GSAP maps the hero's scroll progress onto
 * `video.currentTime`. A proxy object is tweened 0→1 with `scrub` so seeking is
 * smoothed across frames rather than snapping to each scroll delta.
 */
export default function HeroVideo({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLElement>;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    // We drive the frames manually; make sure nothing auto-plays.
    video.pause();

    const progress = { t: 0 };

    const seek = () => {
      const d = video.duration;
      if (!d || Number.isNaN(d)) return;
      const target = Math.min(progress.t, 0.999) * d;
      // Avoid redundant seeks that thrash the decoder.
      if (Math.abs(video.currentTime - target) > 1 / 60) {
        video.currentTime = target;
      }
    };

    const tween = gsap.to(progress, {
      t: 1,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6,
      },
      onUpdate: seek,
    });

    const onLoaded = () => {
      setReady(true);
      // Duration is now known — recompute trigger geometry and paint frame 0.
      ScrollTrigger.refresh();
      seek();
    };

    if (video.readyState >= 1) onLoaded();
    else video.addEventListener("loadedmetadata", onLoaded);

    return () => {
      video.removeEventListener("loadedmetadata", onLoaded);
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [containerRef]);

  return (
    <video
      ref={videoRef}
      className={`h-full w-full object-contain transition-opacity duration-700 ${
        ready ? "opacity-100" : "opacity-0"
      }`}
      src="/hero.mp4"
      muted
      playsInline
      preload="auto"
      // first frame as poster → instant cream-blended image while the mp4 buffers
      poster="/frames/frame_0001.jpg"
      aria-hidden="true"
    />
  );
}
