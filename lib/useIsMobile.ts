"use client";

import { useEffect, useState } from "react";

/**
 * Detects "mobile" for the purpose of the hero swap.
 *
 * We treat a device as mobile when it is touch-primary AND narrow, OR when the
 * UA is a known iOS/Android phone. iOS Safari is the key target: it throttles
 * <video>.currentTime seeking during scroll, which makes mp4 scroll-scrubbing
 * stutter — so those devices get the canvas image-sequence path instead.
 *
 * Returns `null` until measured so the hero can avoid rendering the wrong path
 * (and downloading the wrong asset) during hydration.
 */
export function useIsMobile(): boolean | null {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    const evaluate = () => {
      const ua = navigator.userAgent || "";
      const isIOS =
        /iPhone|iPod/.test(ua) ||
        // iPadOS 13+ reports as Mac; disambiguate via touch points
        (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
      const isAndroidPhone = /Android/.test(ua) && /Mobile/.test(ua);

      const coarse = window.matchMedia("(pointer: coarse)").matches;
      const narrow = window.matchMedia("(max-width: 820px)").matches;

      setIsMobile(isIOS || isAndroidPhone || (coarse && narrow));
    };

    evaluate();
    window.addEventListener("resize", evaluate);
    return () => window.removeEventListener("resize", evaluate);
  }, []);

  return isMobile;
}
