"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FRAME_COUNT, framePath } from "./heroConfig";

gsap.registerPlugin(ScrollTrigger);

/**
 * Mobile scroll-synced hero, drawn as a canvas image-sequence.
 *
 * iOS Safari throttles <video>.currentTime seeking during touch-scroll, which
 * makes mp4 scrubbing stutter. Pre-decoded JPEGs painted to a <canvas> scrub
 * smoothly because there is no decoder seek — we just blit the nearest frame.
 */
export default function HeroSequence({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLElement>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loaded, setLoaded] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const images: HTMLImageElement[] = [];
    let loadedCount = 0;
    const frame = { i: 0 };
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      draw();
    };

    // Draw the current frame with object-fit: contain semantics, on a cream
    // field so the video's cream background blends seamlessly into the page.
    const CREAM = "#F5F0E8";
    const draw = () => {
      const cw = canvas.width;
      const ch = canvas.height;
      ctx.fillStyle = CREAM;
      ctx.fillRect(0, 0, cw, ch);

      const img = images[Math.round(frame.i)];
      if (!img || !img.complete || img.naturalWidth === 0) return;
      const ir = img.naturalWidth / img.naturalHeight;
      const cr = cw / ch;
      let dw: number;
      let dh: number;
      if (ir > cr) {
        // image wider than canvas → fit width, letterbox top/bottom
        dw = cw;
        dh = cw / ir;
      } else {
        // image taller → fit height, pillarbox left/right
        dh = ch;
        dw = ch * ir;
      }
      const dx = (cw - dw) / 2;
      const dy = (ch - dh) / 2;
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    // Preload all frames; paint frame 0 as soon as it arrives.
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = framePath(i);
      img.onload = () => {
        loadedCount += 1;
        setLoaded(loadedCount);
        if (i === 0) draw();
      };
      images[i] = img;
    }

    const progress = { t: 0 };
    const tween = gsap.to(progress, {
      t: 1,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.4,
      },
      onUpdate: () => {
        frame.i = Math.min(progress.t, 0.999) * (FRAME_COUNT - 1);
        draw();
      },
    });

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("orientationchange", resize);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("orientationchange", resize);
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      className={`h-full w-full transition-opacity duration-700 ${
        loaded > 0 ? "opacity-100" : "opacity-0"
      }`}
      aria-hidden="true"
    />
  );
}
