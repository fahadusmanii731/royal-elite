"use client";

import { useEffect } from "react";

/**
 * RevealObserver
 * ─────────────────────────────────────────────────────────────────
 * Adds the "in-view" class to .reveal / .reveal-left / .reveal-right
 * elements as they scroll into the viewport.
 *
 * SETUP:
 *   1. Add this component inside <body> in your layout.tsx:
 *      import RevealObserver from "@/components/RevealObserver";
 *      // inside RootLayout body:  <RevealObserver />
 *
 *   2. Add the scroll animation CSS from animations.css to globals.css
 *
 * USAGE in any component:
 *   <div className="reveal">Animates up when scrolled into view</div>
 *   <div className="reveal-left stagger-1">Slides in from left, delayed</div>
 *   <div className="reveal stagger-2">Staggers 160ms after parent</div>
 */
export default function RevealObserver() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(
      ".reveal, .reveal-left, .reveal-right"
    );

    if (!targets.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}