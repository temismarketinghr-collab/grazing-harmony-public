"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-charcoal/10 bg-cream/70 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <a
          href="#top"
          className="flex items-center gap-3 text-burgundy transition-opacity hover:opacity-80"
          aria-label="Grazing Harmony — home"
        >
          {/* logo.svg inherits currentColor */}
          <img
            src="/logo.svg"
            alt=""
            aria-hidden="true"
            className="h-8 w-8 md:h-10 md:w-10"
            style={{ color: "#6B2737" }}
          />
          <span className="flex flex-col leading-none">
            <span className="whitespace-nowrap font-display text-lg font-medium tracking-luxe text-charcoal md:text-2xl">
              GRAZING HARMONY
            </span>
            <span className="mt-0.5 hidden font-body text-[0.6rem] uppercase tracking-wide2 text-charcoal/55 sm:block">
              Charcuterie · Catering
            </span>
          </span>
        </a>

        <a
          href="#collection"
          className="group relative font-body text-xs uppercase tracking-luxe text-charcoal transition-colors hover:text-burgundy md:text-sm"
        >
          Shop
          <span className="absolute -bottom-1 left-0 h-px w-0 bg-burgundy transition-all duration-300 group-hover:w-full" />
        </a>
      </nav>
    </header>
  );
}
