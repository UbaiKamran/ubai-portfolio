"use client";

import React, { useEffect, useRef } from "react";

interface SkillGroup {
  index: string;
  category: string;
  items: string[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    index: "01",
    category: "Generative AI & LLMs",
    items: [
      "Large Language Models (LLMs)",
      "Retrieval-Augmented Generation (RAG)",
      "Prompt Engineering",
      "LLM Application Development",
      "Groq API",
      "Hybrid Retrieval Systems",
      "Semantic Search",
      "Vector Embeddings",
    ],
  },
  {
    index: "02",
    category: "Machine Learning & Deep Learning",
    items: [
      "Convolutional Neural Networks (CNN)",
      "Deep Learning",
      "Machine Learning Fundamentals",
      "Model Training & Evaluation",
      "scikit-learn",
      "Data Preprocessing",
      "Supervised Learning",
    ],
  },
  {
    index: "03",
    category: "Frameworks & Vector Stores",
    items: [
      "LangChain",
      "ChromaDB",
      "Sentence-Transformers",
      "FastAPI",
      "Streamlit",
      "Selenium",
      "Pandas",
      "Matplotlib",
    ],
  },
  {
    index: "04",
    category: "Languages",
    items: ["Python", "C++", "JavaScript", "TypeScript", "SQL"],
  },
  {
    index: "05",
    category: "Web & Production Systems",
    items: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "REST APIs",
      "Async Programming",
      "Webhook Architecture",
    ],
  },
  {
    index: "06",
    category: "CS Foundations & Hardware",
    items: [
      "Data Structures & Algorithms (DSA)",
      "Digital Logic Design",
      "SystemVerilog / FPGA",
      "Computer Networking",
      "Statistics for ML",
    ],
  },
];

export function SkillsSection() {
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
      id="skills"
      className="bg-[#ffffff] relative overflow-hidden reveal-on-scroll border-t border-[#a5c3e1]/30"
      aria-label="Skills & Technical Stack"
    >
      {/* Visual Texture: Faint Architectural Geometry */}
      <div className="absolute -left-24 -top-24 w-[420px] h-[420px] rounded-full border border-[#a5c3e1]/20 pointer-events-none opacity-50" />

      {/* Visual Texture: Massive Faint Ghost Number "03" */}
      <div 
        aria-hidden="true"
        className="absolute right-4 sm:right-12 top-10 sm:top-16 font-sans font-black text-[#0a0f18]/[0.03] select-none pointer-events-none tracking-tighter leading-none"
        style={{ fontSize: "clamp(80px, 14vw, 190px)" }}
      >
        03
      </div>

      <div className="relative max-w-6xl mx-auto px-6 sm:px-12 py-16 sm:py-20 md:py-24 lg:py-28">
        {/* Section Metadata Header */}
        <div className="flex items-center gap-4 mb-8 sm:mb-10 lg:mb-12">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#2540e8] font-semibold">
            03 // CAPABILITIES &amp; ARCHITECTURES
          </span>
          <div className="flex-1 h-px bg-[#a5c3e1]/40" />
          <span className="font-mono text-[11px] text-[#2540e8] font-bold tracking-wider">
            [ SKILLS ]
          </span>
        </div>

        {/* Dramatic Section Heading */}
        <div className="mb-10 sm:mb-14 lg:mb-16">
          <h2 className="font-sans text-4xl sm:text-6xl md:text-7xl lg:text-[clamp(3.25rem,5.5vw,5.5rem)] font-black text-[#0a0f18] tracking-tighter leading-[0.94]">
            Skills<span className="text-[#2540e8]">.</span>
          </h2>
        </div>

        {/* Strict Aligned Grid: 3 columns on lg, 2 on sm, 1 on mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 lg:gap-x-10 gap-y-8 lg:gap-y-10">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category} className="flex flex-col">
              {/* Category Header with Accent Index */}
              <div className="mb-5 pb-3 border-b border-[#a5c3e1]/45 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#2540e8] tracking-wider">
                    {group.index}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0a0f18] font-bold">
                    {group.category}
                  </span>
                </div>
                <span className="w-1 h-1 rounded-full bg-[#2540e8]" />
              </div>

              {/* Skills Interactive Tag/Pill Grid */}
              <div className="flex flex-wrap gap-2" role="list">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    role="listitem"
                    className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-sans font-medium text-[#1e293b] bg-[#edf5ff]/75 border border-[#0a0f18]/10 hover:border-[#2540e8] hover:bg-[#2540e8]/[0.06] hover:text-[#0a0f18] transition-all duration-200 cursor-default select-none shadow-[0_1px_2px_rgba(0,0,0,0.02)] hover:scale-[1.02]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
