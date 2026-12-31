"use client";

import { useEffect } from "react";

/**
 * On wide screens the project pictures share one pinned frame. This marks the project
 * whose text is in the middle of the screen; globals.css opens its picture like a lens.
 */
export function WorkStage() {
  useEffect(() => {
    const section = document.getElementById("work");
    if (!section) return;
    const copies = Array.from(section.querySelectorAll<HTMLElement>(".work-copy"));
    const pictures = Array.from(section.querySelectorAll<HTMLElement>(".work-picture"));
    const links = Array.from(section.querySelectorAll<HTMLElement>(".work-index a"));

    const show = (index: number) => {
      if (pictures[index].hasAttribute("data-active")) return;
      pictures.forEach((picture, i) => {
        picture.toggleAttribute("data-before", picture.hasAttribute("data-active"));
        picture.toggleAttribute("data-active", i === index);
      });
      links.forEach((link, i) => {
        if (i === index) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
      section.style.setProperty("--tint", copies[index].dataset.tint ?? "");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) show(copies.indexOf(entry.target as HTMLElement));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    copies.forEach((copy) => observer.observe(copy));
    return () => observer.disconnect();
  }, []);

  return null;
}
