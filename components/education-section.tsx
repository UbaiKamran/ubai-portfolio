"use client";

import React, { useEffect, useRef } from "react";
import { GraduationCap } from "lucide-react";

interface EducationItem {
  index: string;
  degree: string;
  institution: string;
  duration: string;
  result: string;
  status?: string;
  isActive?: boolean;
}

const EDUCATION_RECORD: EducationItem[] = [
  {
    index: "01",
    degree: "Intermediate (Higher Secondary School Certificate)",
    institution: "Government College University (GCU) Lahore",
    duration: "2022–2024",
    result: "971 / 1200 · Grade A+",
  },
  {
    index: "02",
    degree: "Bachelor of Science in Artificial Intelligence",
    institution: "University of Engineering & Technology (UET) Lahore",
    duration: "2025–2029 (In Progress)",
    result: "4 Semesters Completed · CGPA 3.3+",
    status: "Active",
    isActive: true,
  },
];

export function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const dividerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const sectionObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-revealed");
          sectionObserver.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );

    sectionObserver.observe(el);

    const lineObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            lineObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    dividerRefs.current.forEach((div) => {
      if (div) lineObserver.observe(div);
    });

    return () => {
      sectionObserver.disconnect();
      lineObserver.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="education"
      className="bg-[#edf5ff] relative overflow-hidden reveal-on-scroll border-t border-[#a5c3e1]/35"
      aria-label="Academic Background & Education"
    >
      {/* Background Technical Grid Overlay */}
      <div className="absolute inset-0 bg-tech-grid opacity-25 pointer-events-none" />

      {/* Visual Texture: Faint Architectural Ring */}
      <div className="absolute -right-24 top-1/4 w-[480px] h-[480px] rounded-full border border-[#a5c3e1]/20 pointer-events-none opacity-50" />

      {/* Visual Texture: Massive Faint Ghost Number "02" */}
      <div 
        aria-hidden="true"
        className="absolute right-4 sm:right-12 top-10 sm:top-16 font-sans font-black text-[#0a0f18]/[0.03] select-none pointer-events-none tracking-tighter leading-none"
        style={{ fontSize: "clamp(80px, 14vw, 190px)" }}
      >
        02
      </div>

      <div className="relative max-w-6xl mx-auto px-6 sm:px-12 py-16 sm:py-20 md:py-24 lg:py-28">
        {/* Section Metadata Header */}
        <div className="flex items-center gap-4 mb-8 sm:mb-10 lg:mb-12">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#2540e8] font-semibold">
            02 // ACADEMIC RECORD &amp; FOUNDATION
          </span>
          <div className="flex-1 h-px bg-[#a5c3e1]/45" />
          <span className="font-mono text-[11px] text-[#2540e8] font-bold tracking-wider">
            [ EDUCATION ]
          </span>
        </div>

        {/* Dramatic Section Heading */}
        <div className="mb-10 sm:mb-14 lg:mb-16">
          <h2 className="font-sans text-4xl sm:text-6xl md:text-7xl lg:text-[clamp(3.25rem,5.5vw,5.5rem)] font-black text-[#0a0f18] tracking-tighter leading-[0.94]">
            Education<span className="text-[#2540e8]">.</span>
          </h2>
        </div>

        {/* Vertical Editorial Timeline */}
        <div className="space-y-0 relative">
          {EDUCATION_RECORD.map((item, i) => (
            <div
              key={item.index}
              className="group relative"
            >
              {/* Animated Horizontal Divider */}
              <div
                ref={(el) => {
                  dividerRefs.current[i] = el;
                }}
                className="h-px bg-[#a5c3e1]/50 line-reveal w-full"
              />

              <div className="py-7 sm:py-9 lg:py-11 grid grid-cols-1 lg:grid-cols-[100px_1fr] gap-6 lg:gap-12 items-start">
                {/* Large Display Index Number */}
                <div className="flex items-center lg:items-start pt-1">
                  <span className="font-mono text-3xl sm:text-4xl lg:text-5xl font-black text-[#2540e8] tracking-tight select-none">
                    {item.index}
                  </span>
                </div>

                {/* Timeline Content */}
                <div className="min-w-0">
                  {/* Top degree / level header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#607d9b] font-semibold flex items-center gap-2">
                      <GraduationCap className="w-3.5 h-3.5 text-[#2540e8]" />
                      {item.degree}
                    </span>

                    {item.isActive && (
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 border border-[#2540e8]/30 shadow-sm">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2540e8] opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2540e8]"></span>
                        </span>
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2540e8]">
                          {item.status}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Institution Name Heading */}
                  <h3 className="font-sans text-xl sm:text-2xl lg:text-[1.85rem] font-extrabold text-[#0a0f18] leading-tight tracking-tight mb-3 sm:mb-4">
                    {item.institution}
                  </h3>

                  {/* Metadata Row: Duration + Academic Result */}
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 border-t border-[#a5c3e1]/30">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#607d9b] font-semibold">
                        DURATION:
                      </span>
                      <span className="font-mono text-xs text-[#0a0f18] font-medium">
                        {item.duration}
                      </span>
                    </div>

                    <div className="hidden sm:block w-px h-3 bg-[#a5c3e1]/60" />

                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#607d9b] font-semibold">
                        RESULT / PERFORMANCE:
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#2540e8]">
                        {item.result}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Bottom Divider */}
          <div
            ref={(el) => {
              dividerRefs.current[EDUCATION_RECORD.length] = el;
            }}
            className="h-px bg-[#a5c3e1]/50 line-reveal w-full"
          />
        </div>
      </div>
    </section>
  );
}

export default EducationSection;
