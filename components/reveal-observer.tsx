"use client";

import { useEffect } from "react";

/**
 * Marks every [data-reveal] element once, the first time it scrolls into view,
 * and pauses the rotating rings while they are off screen.
 * The animations themselves live in globals.css, so sections stay server-rendered.
 */
export function RevealObserver() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const alreadyPassed = entry.boundingClientRect.bottom < 0;
          if (!entry.isIntersecting && !alreadyPassed) continue;
          entry.target.setAttribute("data-shown", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));

    const rings = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting);
      },
      { rootMargin: "100px" },
    );
    document.querySelectorAll(".hero-ring, .orbit").forEach((el) => rings.observe(el));

    return () => {
      observer.disconnect();
      rings.disconnect();
    };
  }, []);

  return null;
}
