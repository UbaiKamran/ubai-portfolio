"use client";

import React, { useEffect, useRef } from "react";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-revealed");
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="bg-[#ffffff] relative overflow-hidden reveal-on-scroll border-t border-[#a5c3e1]/30"
      aria-label="About Ubai Kamran"
    >
      {/* Visual Texture: Faint Architectural Ring Motif echoing Hero */}
      <div className="absolute -right-24 -top-24 w-[420px] h-[420px] rounded-full border border-[#a5c3e1]/20 pointer-events-none opacity-60" />
      <div className="absolute -right-16 -top-16 w-[340px] h-[340px] rounded-full border border-dashed border-[#a5c3e1]/15 pointer-events-none opacity-40" />

      {/* Visual Texture: Corner Technical Grid Pattern */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-tech-grid opacity-25 pointer-events-none" />

      {/* Visual Texture: Massive Faint Ghost Number "01" */}
      <div 
        aria-hidden="true"
        className="absolute right-4 sm:right-12 top-10 sm:top-16 font-sans font-black text-[#0a0f18]/[0.03] select-none pointer-events-none tracking-tighter leading-none"
        style={{ fontSize: "clamp(80px, 14vw, 190px)" }}
      >
        01
      </div>

      <div className="relative max-w-6xl mx-auto px-6 sm:px-12 py-16 sm:py-20 md:py-24 lg:py-28">
        {/* Section Metadata Header */}
        <div className="flex items-center gap-4 mb-8 sm:mb-10 lg:mb-12">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#2540e8] font-semibold">
            01 // PROFILE &amp; DIRECTIVE
          </span>
          <div className="flex-1 h-px bg-[#a5c3e1]/40" />
          <span className="font-mono text-[11px] text-[#2540e8] font-bold tracking-wider">
            [ ABOUT ]
          </span>
        </div>

        {/* Dramatic Section Heading */}
        <div className="mb-10 sm:mb-14 lg:mb-16">
          <h2 className="font-sans text-4xl sm:text-6xl md:text-7xl lg:text-[clamp(3.25rem,5.5vw,5.5rem)] font-black text-[#0a0f18] tracking-tighter leading-[0.94]">
            About<span className="text-[#2540e8]">.</span>
          </h2>
        </div>

        {/* Two-column layout: Rotated accent label left, prose right */}
        <div className="grid grid-cols-1 lg:grid-cols-[100px_1fr] gap-12 lg:gap-16 items-start">
          {/* Left: Decorative Rotated Vertical Label in Accent Color */}
          <div className="hidden lg:flex flex-col items-center pt-2">
            <div className="flex flex-col items-center gap-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2540e8]" />
              <div className="w-px h-24 bg-[#2540e8]/40" />
              <span
                className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#2540e8] font-semibold select-none whitespace-nowrap"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                UBAI KAMRAN — AI/ML ENGINEER &amp; ARCHITECT
              </span>
            </div>
          </div>

          {/* Right: Editorial Prose (Pure Personal Introduction) */}
          <div className="max-w-[72ch]">
            <p className="font-sans text-lg sm:text-xl text-[#0a0f18] font-semibold leading-[1.75] mb-8 tracking-[-0.01em]">
              I am Ubai Kamran — an AI/ML Engineer dedicated to engineering robust Generative AI systems, Machine Learning models, and Deep Learning architectures, with specialized expertise in Large Language Model (LLM) applications and Retrieval-Augmented Generation (RAG) pipelines.
            </p>

            <p className="font-sans text-[1.0625rem] sm:text-[1.125rem] text-[#334155] leading-[1.85] mb-8 tracking-[-0.01em]">
              My build philosophy is defined by execution and utility: I do not build toy projects, replicate boilerplate tutorials, or produce throwaway proofs of concept. What I construct is engineered to deploy, scale under real workloads, and solve non-trivial problems with measurable impact for end users.
            </p>

            <p className="font-sans text-[1.0625rem] sm:text-[1.125rem] text-[#334155] leading-[1.85] tracking-[-0.01em]">
              I operate across the complete AI development lifecycle — from hybrid vector retrieval, embeddings, and context curation to high-throughput inference and autonomous agentic workflows. Every system I design is held to a singular standard: does it work reliably and create real value in production?
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
