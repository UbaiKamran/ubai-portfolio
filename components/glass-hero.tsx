"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, Sparkles, Terminal, X } from "lucide-react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
] as const;

export function GlassHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const revealLayerRef = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);

  // Target coordinates for lerp smoothing
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const isInteracting = useRef(false);
  const hasUserInteracted = useRef(false);
  const rafId = useRef<number | null>(null);
  const touchStartPos = useRef<{ x: number; y: number } | null>(null);
  const isRevealDrag = useRef(false);
  const REVEAL_DRAG_THRESHOLD_PX = 8;

  // State for coordinate HUD display and reduced motion
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);

  // Cubic bezier easing function for 2.5s initial sweep: cubic-bezier(0.16, 1, 0.3, 1)
  const cubicBezierEase = (t: number) => {
    // Specialized approximation of cubic-bezier(0.16, 1, 0.3, 1)
    return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
  };

  // Mask update helper
  const updateMask = useCallback((x: number, y: number, radius = 160) => {
    if (!revealLayerRef.current) return;

    if (isReducedMotion) {
      // 50/50 split reveal for reduced motion
      const splitMask = "linear-gradient(90deg, black 0%, black 50%, transparent 50%, transparent 100%)";
      revealLayerRef.current.style.webkitMaskImage = splitMask;
      revealLayerRef.current.style.maskImage = splitMask;
      return;
    }

    const maskString = `radial-gradient(circle ${radius}px at ${x}px ${y}px, black 0%, black ${radius * 0.45}px, rgba(0, 0, 0, 0.75) ${radius * 0.75}px, transparent 100%)`;
    revealLayerRef.current.style.webkitMaskImage = maskString;
    revealLayerRef.current.style.maskImage = maskString;

    if (reticleRef.current) {
      reticleRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }
  }, [isReducedMotion]);

  useEffect(() => {
    // Check reduced motion preference
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setIsReducedMotion(true);
      setIsReady(true);
      if (revealLayerRef.current) {
        const splitMask = "linear-gradient(90deg, black 0%, black 50%, transparent 50%, transparent 100%)";
        revealLayerRef.current.style.webkitMaskImage = splitMask;
        revealLayerRef.current.style.maskImage = splitMask;
      }
      return;
    }

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      setIsReducedMotion(e.matches);
    };
    mediaQuery.addEventListener("change", handleReducedMotionChange);

    // Initialize dimensions
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const width = rect.width || window.innerWidth;
    const height = rect.height || window.innerHeight;

    // Default focal point around portrait face (slightly above center-right on desktop, center-top on mobile)
    const isDesktop = width >= 768;
    const defaultX = isDesktop ? width * 0.53 : width * 0.50;
    const defaultY = isDesktop ? height * 0.38 : height * 0.36;

    targetPos.current = { x: defaultX, y: defaultY };
    currentPos.current = { x: isDesktop ? width * 0.2 : width * 0.1, y: defaultY };

    // Run auto-sweep animation over ~2.5s
    const startTime = performance.now();
    const duration = 2500; // 2.5s sweep

    const autoSweepStartX = isDesktop ? width * 0.15 : width * 0.1;
    const autoSweepPeakX = isDesktop ? width * 0.78 : width * 0.85;
    const sweepY = defaultY;

    setIsReady(true);

    const animate = (now: number) => {
      if (!hasUserInteracted.current) {
        const elapsed = now - startTime;
        if (elapsed < duration) {
          // Progress 0 -> 1 -> 0 sweep
          const linearProgress = elapsed / duration;
          // Sweep across screen and return gracefully
          const sweepProgress = Math.sin(linearProgress * Math.PI);
          const eased = cubicBezierEase(sweepProgress);
          
          const sweepX = autoSweepStartX + (autoSweepPeakX - autoSweepStartX) * eased;
          targetPos.current = { x: sweepX, y: sweepY };
        } else {
          // Gently settle to portrait face focal point
          targetPos.current = { x: defaultX, y: defaultY };
        }
      }

      // Smooth lerp smoothing: factor 0.10 for fluid liquid feel
      const lerpFactor = 0.10;
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * lerpFactor;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * lerpFactor;

      const dynamicRadius = isDesktop ? 170 : 135;
      updateMask(currentPos.current.x, currentPos.current.y, dynamicRadius);
      setCoords({
        x: Math.round(currentPos.current.x),
        y: Math.round(currentPos.current.y),
      });

      rafId.current = requestAnimationFrame(animate);
    };

    rafId.current = requestAnimationFrame(animate);

    return () => {
      mediaQuery.removeEventListener("change", handleReducedMotionChange);
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, [updateMask]);

  // Pointer event handlers (mouse / pen only — touch is handled separately)
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;

    hasUserInteracted.current = true;
    isInteracting.current = true;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    targetPos.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) {
      touchStartPos.current = null;
      isRevealDrag.current = false;
      return;
    }
    const touch = e.touches[0];
    touchStartPos.current = { x: touch.clientX, y: touch.clientY };
    isRevealDrag.current = false;
    // Position the reveal at the finger immediately; do not capture the gesture.
    updateMaskFromTouch(touch);
  };

  const updateMaskFromTouch = (touch: React.Touch) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    hasUserInteracted.current = true;
    isInteracting.current = true;
    targetPos.current = {
      x: touch.clientX - rect.left,
      y: touch.clientY - rect.top,
    };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    // Never preventDefault — native vertical scroll must always win.
    if (e.touches.length === 0) return;

    const touch = e.touches[0];

    if (touchStartPos.current) {
      const dy = Math.abs(touch.clientY - touchStartPos.current.y);
      const dx = Math.abs(touch.clientX - touchStartPos.current.x);
      if (dy >= REVEAL_DRAG_THRESHOLD_PX || dx >= REVEAL_DRAG_THRESHOLD_PX) {
        isRevealDrag.current = true;
      }
    }

    // Additive visual only: follow the finger (including during pan-y scroll).
    updateMaskFromTouch(touch);
  };

  const handleTouchEnd = () => {
    touchStartPos.current = null;
    isRevealDrag.current = false;
    isInteracting.current = false;
  };

  const handlePointerLeave = () => {
    isInteracting.current = false;
  };

  return (
    <section
      ref={containerRef}
      id="hero"
      aria-label="Ubai Mughal Portfolio Hero"
      onPointerMove={handlePointerMove}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
      onPointerLeave={handlePointerLeave}
      className="hero-container bg-[#edf5ff] text-ink select-none flex flex-col justify-between touch-pan-y"
    >
      {/* =========================================================================
          LAYER 1: BASE EDITORIAL PORTRAIT (High-Key Pale Blue)
          Preloaded with priority, fill, object-cover, object-center
          ========================================================================= */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Desktop Pair (>= 768px OR landscape) */}
        <div className="hero-layer-desktop absolute inset-0 w-full h-full">
          <Image
            src="/images/base-desktop.webp"
            alt="Ubai Mughal Editorial Portrait Base"
            fill
            priority
            sizes="100vw"
            quality={95}
            className="object-cover object-center w-full h-full select-none"
          />
        </div>
        {/* Mobile Pair (< 768px portrait) */}
        <div className="hero-layer-mobile absolute inset-0 w-full h-full">
          <Image
            src="/images/base-mobile.webp"
            alt="Ubai Mughal Editorial Portrait Base Mobile"
            fill
            priority
            sizes="100vw"
            quality={95}
            className="object-cover object-center w-full h-full select-none"
          />
        </div>
      </div>

      {/* =========================================================================
          LAYER 2: REVEAL PORTRAIT (Liquid-Glass Anatomical Layer, Masked)
          Pixel-aligned with Layer 1, revealed through cursor-following radial mask
          ========================================================================= */}
      <div
        ref={revealLayerRef}
        className="absolute inset-0 z-10 overflow-hidden pointer-events-none transition-opacity duration-300"
        style={{
          opacity: isReady ? 1 : 0,
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
        }}
      >
        {/* Desktop Reveal Pair */}
        <div className="hero-layer-desktop absolute inset-0 w-full h-full">
          <Image
            src="/images/reveal-desktop.webp"
            alt="Ubai Mughal Liquid-Glass Anatomical Reveal"
            fill
            priority
            sizes="100vw"
            quality={95}
            className="object-cover object-center w-full h-full select-none"
          />
        </div>
        {/* Mobile Reveal Pair */}
        <div className="hero-layer-mobile absolute inset-0 w-full h-full">
          <Image
            src="/images/reveal-mobile.webp"
            alt="Ubai Mughal Liquid-Glass Anatomical Reveal Mobile"
            fill
            priority
            sizes="100vw"
            quality={95}
            className="object-cover object-center w-full h-full select-none"
          />
        </div>
      </div>

      {/* =========================================================================
          LAYER 3: TECHNICAL GRID & LARGE FINE-LINE CIRCLE
          Editorial lines, coordinate ticks, precision indicators
          ========================================================================= */}
      <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-tech-grid opacity-35" />

        {/* Large Fine-Line Background Circle (Architectural ring) */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[clamp(280px,50vmin,640px)] aspect-square rounded-full border border-[#85a8cc]/30 opacity-60 pointer-events-none">
          <div className="absolute inset-6 rounded-full border border-dashed border-[#85a8cc]/20 animate-spin-slow" />
          {/* Alignment Crosshairs on circle perimeter */}
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 flex items-center justify-center text-[#7193b5] font-mono text-[9px]">
            +00°
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 flex items-center justify-center text-[#7193b5] font-mono text-[9px]">
            +180°
          </div>
          <div className="absolute top-1/2 -left-3 -translate-y-1/2 w-4 h-4 flex items-center justify-center text-[#7193b5] font-mono text-[9px]">
            +270°
          </div>
          <div className="absolute top-1/2 -right-3 -translate-y-1/2 w-4 h-4 flex items-center justify-center text-[#7193b5] font-mono text-[9px]">
            +90°
          </div>
        </div>

        {/* Precision Corner Crosshairs & Labels */}
        <div className="absolute top-16 sm:top-20 left-6 sm:left-10 font-mono text-[10px] text-[#607d9b] tracking-wider hidden sm:flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-tech-blue/70 rounded-full inline-block" />
          <span>SYS.01 // OPTICAL REVEAL ENGINE</span>
        </div>

        <div className="absolute top-16 sm:top-20 right-6 sm:right-10 font-mono text-[10px] text-[#607d9b] tracking-wider hidden sm:flex items-center gap-3">
          <span>X: {coords.x}PX</span>
          <span>•</span>
          <span>Y: {coords.y}PX</span>
          <span className="px-1.5 py-0.5 rounded bg-white/70 border border-[#a5c3e1]/40 text-[#334e68] text-[9px]">
            ANATOMY: 100%
          </span>
        </div>

        {/* Dynamic Soft Cursor Reticle Ring */}
        {!isReducedMotion && (
          <div
            ref={reticleRef}
            className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-opacity duration-300 opacity-60 hidden md:block"
          >
            <div className="w-10 h-10 -ml-5 -mt-5 rounded-full border border-tech-blue/40 flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-tech-blue/80 rounded-full" />
            </div>
          </div>
        )}

        {/* Bottom Technical Bar Indicator */}
        <div className="absolute bottom-3 sm:bottom-4 right-6 sm:right-10 font-mono text-[10px] text-[#607d9b] tracking-widest hidden md:flex items-center gap-4">
          <span>PIXEL_ALIGNED // DUAL_LAYER</span>
          <span>[ 16:9 // 9:16 RESPONSIVE ]</span>
        </div>
      </div>

      {/* =========================================================================
          LAYER 5: NAVIGATION (Top Bar)
          Logo/wordmark "UBAI MUGHAL" (left), Links "Work", "About", "Contact" (right)
          ========================================================================= */}
      <header className="relative z-40 w-full px-4 sm:px-10 lg:px-12 pt-4 sm:pt-6 flex items-center justify-between pointer-events-auto">
        {/* Logo / Wordmark */}
        <a
          href="#"
          className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-[#a5c3e1]/40 shadow-sm font-mono text-xs sm:text-sm font-semibold tracking-widest text-ink hover:text-tech-blue transition-colors uppercase"
        >
          <span className="w-2 h-2 rounded-full bg-ink group-hover:bg-tech-blue transition-colors" />
          <span>UBAI MUGHAL</span>
        </a>

        {/* Center Live Status Pill (Responsive) */}
        <div className="hidden lg:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-[#a5c3e1]/50 shadow-sm text-ink text-xs font-mono">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="tracking-wide">AI/ML ENGINEER — OPEN FOR COLLABORATION</span>
        </div>

        {/* Right Navigation — pill links on md+, hamburger dropdown on mobile */}
        <div className="relative">
          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center gap-0.5 lg:gap-1 bg-white/70 backdrop-blur-md border border-[#a5c3e1]/40 p-1 sm:p-1.5 rounded-full shadow-sm"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-2 lg:px-3.5 py-1 font-mono text-[11px] sm:text-xs uppercase tracking-wider text-ink hover:text-tech-blue hover:bg-white/80 rounded-full transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setIsNavOpen((open) => !open)}
              aria-expanded={isNavOpen}
              aria-controls="mobile-nav-menu"
              aria-label={isNavOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/70 backdrop-blur-md border border-[#a5c3e1]/40 shadow-sm text-ink hover:text-tech-blue transition-colors duration-200"
            >
              {isNavOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>

            {isNavOpen && (
              <nav
                id="mobile-nav-menu"
                aria-label="Mobile Navigation"
                className="absolute right-0 top-full mt-2 min-w-[180px] py-2 px-1.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#a5c3e1]/40 shadow-lg z-50"
              >
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsNavOpen(false)}
                    className="block px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-ink hover:text-tech-blue hover:bg-[#2540e8]/[0.06] rounded-xl transition-all duration-200"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            )}
          </div>
        </div>
      </header>

      {/* =========================================================================
          LAYER 4: HEADLINE & EDITORIAL COPY (Lower-Left / Left-Center Position)
          Readable against base and reveal states via curated high-contrast styling
          ========================================================================= */}
      <main className="relative z-30 px-4 sm:px-10 lg:px-12 pb-5 sm:pb-8 lg:pb-10 max-w-lg pointer-events-auto">
        <div className="bg-white/85 backdrop-blur-lg border border-[#a5c3e1]/55 rounded-2xl sm:rounded-3xl p-5 sm:p-7 lg:p-8 shadow-[0_16px_45px_rgba(15,23,42,0.07)] relative overflow-hidden transition-all duration-300">
          {/* Subtle top indicator */}
          <div className="flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-[#475569] mb-2 sm:mb-2.5">
            <Terminal className="w-3.5 h-3.5 text-tech-blue" />
            <span>PORTFOLIO // 2025–2026</span>
          </div>

          {/* Headline (Albert Sans, Bold) */}
          <h1 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-ink tracking-tight leading-[1.1] mb-2 sm:mb-2.5">
            Ubai Mughal
          </h1>

          {/* Subheadline */}
          <h2 className="text-sm sm:text-base lg:text-lg font-semibold text-[#1e293b] leading-snug mb-2.5 sm:mb-3.5 tracking-tight">
            AI/ML Engineer — <span className="text-[#334155] font-normal">Building RAG pipelines &amp; LLM applications</span>
          </h2>

          {/* Body Copy */}
          <p className="text-xs sm:text-[0.9375rem] text-ink-muted leading-relaxed mb-4 sm:mb-6 max-w-md">
            BS Artificial Intelligence @ UET Lahore. Currently building production-grade RAG systems and LLM-powered tools.
          </p>

          {/* CTA Buttons: Two White Pill Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5">
            <a
              href="#work"
              className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white hover:bg-slate-50 text-ink font-mono text-xs sm:text-xs font-medium uppercase tracking-wider border border-[#94b3d1]/70 shadow-[0_4px_14px_rgba(0,0,0,0.04)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 inline-flex items-center gap-2"
            >
              <span>View Work</span>
              <span className="w-1.5 h-1.5 rounded-full bg-tech-blue" />
            </a>

            <a
              href="mailto:ubaimughal186@gmail.com"
              className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white hover:bg-slate-50 text-ink font-mono text-xs sm:text-xs font-medium uppercase tracking-wider border border-[#94b3d1]/70 shadow-[0_4px_14px_rgba(0,0,0,0.04)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 inline-flex items-center gap-2 group"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-4 h-4 text-[#607d9b] group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile interaction hint */}
          <div className="mt-3.5 sm:mt-4 pt-2.5 sm:pt-3 border-t border-[#a5c3e1]/30 flex items-center justify-between font-mono text-[9px] sm:text-[10px] text-[#607d9b]">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-tech-blue" />
              <span className="hidden sm:inline">Hover cursor or drag touch to reveal anatomical layers</span>
              <span className="sm:hidden">Drag finger to inspect liquid-glass anatomy</span>
            </span>
            <span className="tracking-wider">[INTERACTIVE]</span>
          </div>
        </div>
      </main>
    </section>
  );
}
export default GlassHero;
