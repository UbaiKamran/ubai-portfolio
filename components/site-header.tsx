"use client";

import { useEffect, useRef, useState } from "react";
import { NAV_LINKS, SITE } from "@/lib/site";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const buttonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const topEdgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const topEdge = topEdgeRef.current;
    if (!topEdge) return;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    observer.observe(topEdge);
    return () => observer.disconnect();
  }, []);

  // Marks the section in the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(`#${entry.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  // Over the hero photo, the name and the menu each sit in a matching light pill.
  const pill = `flex min-h-11 items-center rounded-full transition-colors duration-200 ${
    scrolled || open ? "" : "bg-paper/90"
  }`;

  return (
    <>
      {/* Once this scrolls away, the header gets a solid background. */}
      <div ref={topEdgeRef} className="absolute top-0 h-6 w-px" aria-hidden="true" />
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-40 text-ink transition-colors duration-200 ${
          scrolled || open ? "bg-paper" : "bg-transparent"
        } ${scrolled ? "border-b border-ink/10" : ""}`}
      >
        <div className="wrap flex h-16 items-center justify-between">
          <a href="#hero" className={`${pill} -ml-3.5 px-3.5 text-lg font-bold tracking-tight sm:-ml-6 sm:px-6`}>
            {SITE.name}
          </a>

          <nav aria-label="Main" className="hidden nav:block">
            <ul className={`${pill} -mr-6 px-2`}>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={current === link.href ? "true" : undefined}
                    className="nav-link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className={`${pill} -mr-3.5 px-3.5 font-semibold sm:-mr-6 sm:px-6 nav:hidden`}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>

        <nav id="mobile-menu" aria-label="Main" hidden={!open} className="nav:hidden">
          <ul className="wrap pb-6">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="border-t border-ink/10">
                <a href={link.href} onClick={() => setOpen(false)} className="block py-3.5 text-xl font-semibold">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
