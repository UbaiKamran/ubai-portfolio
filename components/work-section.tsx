"use client";

import React, { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";

interface Project {
  index: string;
  title: string;
  description: string;
  stack: string[];
  link: string;
  highlight?: string;
}

const FEATURED: Project[] = [
  {
    index: "01",
    title: "UET Assistant Chatbot",
    description:
      "A Retrieval-Augmented Generation chatbot that answers questions about UET Lahore's 251-page undergraduate prospectus with cited, conflict-aware responses. Built with structure-aware document chunking, hybrid semantic + metadata retrieval, and a tuned similarity threshold for precision. Deployed and used by real UET juniors — generated 2,233+ LinkedIn impressions and 50+ live API queries within 24 hours of launch.",
    highlight: "2,233+ impressions · 50+ live queries in 24 h",
    stack: [
      "Python",
      "LangChain",
      "ChromaDB",
      "Sentence-Transformers",
      "Groq API",
      "Streamlit",
    ],
    link: "https://uet-rag-assistant.streamlit.app/",
  },
  {
    index: "02",
    title: "EyeScan",
    description:
      "A CNN-based deep learning pipeline for automated eye disease detection, built during an internship at the National Center of Artificial Intelligence (NCAI), Lahore. Designed and trained a convolutional neural network to classify ocular conditions from image data, focused on diagnostic accuracy and real-world clinical applicability.",
    highlight: "Deep CNN Architecture · NCAI Laboratory Deployment",
    stack: ["Python", "TensorFlow/Keras", "CNN Architecture", "Image Preprocessing", "scikit-learn"],
    link: "https://github.com/UbaiKamran/Eye-Scan-Ai",
  },
  {
    index: "03",
    title: "J.A.R.V.I.S. — Autonomous Voice Assistant",
    description:
      "A Python-based conversational voice assistant engineered for natural command execution and task automation, inspired by real-time human-AI interaction systems. Handles speech recognition, natural language command parsing, and autonomous task execution end-to-end.",
    highlight: "Real-time Voice Pipeline · Autonomous Task Engine",
    stack: ["Python", "Speech Recognition", "NLP", "Task Automation", "FastAPI"],
    link: "https://github.com/UbaiKamran/J.A.R.V.I.S",
  },
];

const MORE: { index: string; title: string; description: string; link: string }[] = [
  {
    index: "04",
    title: "WhatsApp AI Customer Support Bot",
    description:
      "Meta Cloud API + FastAPI + Groq/RAG-powered support automation for restaurant and hotel clients",
    link: "xxxxprojectlink4",
  },
  {
    index: "05",
    title: "Mobile Price Predictor",
    description: "ML regression model for price estimation, built at NCAI",
    link: "https://github.com/UbaiKamran/mobile-price-predictor",
  },
  {
    index: "06",
    title: "AI Web Scraper",
    description:
      "LangChain + Mistral API + Selenium autonomous scraping pipeline",
    link: "https://github.com/UbaiKamran/Web-Scraper",
  },
];

export function WorkSection() {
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

    // Observer for project horizontal line animations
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
      id="work"
      className="bg-[#edf5ff] relative overflow-hidden reveal-on-scroll border-t border-[#a5c3e1]/35"
      aria-label="Work and Projects"
    >
      {/* Background Technical Grid Overlay */}
      <div className="absolute inset-0 bg-tech-grid opacity-25 pointer-events-none" />

      {/* Visual Texture: Faint Architectural Ring Motif */}
      <div className="absolute -left-24 top-1/3 w-[500px] h-[500px] rounded-full border border-[#a5c3e1]/20 pointer-events-none opacity-50" />

      {/* Visual Texture: Massive Faint Ghost Number "04" */}
      <div 
        aria-hidden="true"
        className="absolute right-4 sm:right-12 top-10 sm:top-16 font-sans font-black text-[#0a0f18]/[0.03] select-none pointer-events-none tracking-tighter leading-none"
        style={{ fontSize: "clamp(80px, 14vw, 190px)" }}
      >
        04
      </div>

      <div className="relative max-w-6xl mx-auto px-6 sm:px-12 py-16 sm:py-20 md:py-24 lg:py-28">
        {/* Section Metadata Header */}
        <div className="flex items-center gap-4 mb-8 sm:mb-10 lg:mb-12">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#2540e8] font-semibold">
            04 // SELECTED SYSTEMS &amp; BENCHMARKS
          </span>
          <div className="flex-1 h-px bg-[#a5c3e1]/45" />
          <span className="font-mono text-[11px] text-[#2540e8] font-bold tracking-wider">
            [ WORK ]
          </span>
        </div>

        {/* Dramatic Section Heading */}
        <div className="mb-10 sm:mb-14 lg:mb-16">
          <h2 className="font-sans text-4xl sm:text-6xl md:text-7xl lg:text-[clamp(3.25rem,5.5vw,5.5rem)] font-black text-[#0a0f18] tracking-tighter leading-[0.94]">
            Featured Work<span className="text-[#2540e8]">.</span>
          </h2>
        </div>

        {/* Featured Projects List */}
        <div className="space-y-0">
          {FEATURED.map((project, i) => (
            <article
              key={project.index}
              className="group relative"
              aria-label={project.title}
            >
              {/* Animated Horizontal Divider Line */}
              <div
                ref={(el) => {
                  dividerRefs.current[i] = el;
                }}
                className="h-px bg-[#a5c3e1]/50 line-reveal w-full"
              />

              <div className="py-8 sm:py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-[100px_1fr] gap-6 lg:gap-12 items-start">
                {/* Large Display Index Number */}
                <div className="flex items-center lg:items-start pt-1">
                  <span className="font-mono text-3xl sm:text-4xl lg:text-5xl font-black text-[#2540e8] tracking-tight select-none">
                    {project.index}
                  </span>
                </div>

                {/* Main Project Details */}
                <div className="min-w-0">
                  {/* Title + Interactive Link Header */}
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/title inline-block focus:outline-none"
                    >
                      <h3 className="font-sans text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#0a0f18] leading-tight tracking-tight accent-underline-hover">
                        {project.title}
                      </h3>
                    </a>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title}`}
                      className="flex-shrink-0 mt-1 w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#0a0f18]/15 bg-white/80 hover:bg-[#2540e8] hover:border-[#2540e8] flex items-center justify-center transition-all duration-200 group/btn shadow-sm"
                    >
                      <ArrowUpRight className="w-4 h-4 text-[#2540e8] group-hover/btn:text-white group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200" />
                    </a>
                  </div>

                  {/* Metric Pull-Quote with Accent Left Border */}
                  {project.highlight && (
                    <div className="border-l-2 border-[#2540e8] pl-4 py-1 my-4 bg-[#2540e8]/[0.04] rounded-r-md">
                      <p className="font-mono text-xs sm:text-sm font-semibold tracking-wide text-[#2540e8]">
                        — {project.highlight}
                      </p>
                    </div>
                  )}

                  {/* Project Description */}
                  <p className="font-sans text-[0.9375rem] sm:text-base text-[#334155] leading-[1.75] mb-6 max-w-[68ch]">
                    {project.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#607d9b] font-semibold mr-1">
                      STACK
                    </span>
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-white/80 text-[#334155] border border-[#a5c3e1]/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* Final Bottom Divider Line */}
          <div
            ref={(el) => {
              dividerRefs.current[FEATURED.length] = el;
            }}
            className="h-px bg-[#a5c3e1]/50 line-reveal w-full"
          />
        </div>

        {/* More Projects Subsection */}
        <div className="mt-14 sm:mt-18 lg:mt-20">
          <div className="flex items-center gap-4 mb-8">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#2540e8] font-semibold">
              ARCHIVED &amp; EXPERIMENTAL SYSTEMS
            </span>
            <div className="flex-1 h-px bg-[#a5c3e1]/30" />
            <span className="font-mono text-[10px] text-[#607d9b] uppercase tracking-wider">
              [ 03 MORE ]
            </span>
          </div>

          <ul className="space-y-0" role="list">
            {MORE.map((p) => (
              <li key={p.title}>
                <div className="h-px bg-[#a5c3e1]/25" />
                <a
                  href={p.link === "xxxxprojectlink4" ? undefined : p.link}
                  target={p.link === "xxxxprojectlink4" ? undefined : "_blank"}
                  rel={p.link === "xxxxprojectlink4" ? undefined : "noopener noreferrer"}
                  className="group flex items-center justify-between gap-6 py-6 hover:bg-[#2540e8]/[0.05] transition-all duration-200 -mx-4 px-4 rounded-xl"
                >
                  <div className="flex items-start sm:items-center gap-4 sm:gap-6 min-w-0">
                    <span className="font-mono text-xs font-bold text-[#2540e8] tracking-wider flex-shrink-0 mt-0.5 sm:mt-0">
                      {p.index}
                    </span>
                    <div className="min-w-0">
                      <span className="font-sans text-base font-bold text-[#0a0f18] group-hover:text-[#2540e8] leading-snug block transition-colors duration-150">
                        {p.title}
                      </span>
                      <span className="font-sans text-xs sm:text-sm text-[#64748b] leading-snug mt-1 block">
                        {p.description}
                      </span>
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full border border-transparent group-hover:border-[#2540e8]/30 group-hover:bg-white flex items-center justify-center flex-shrink-0 transition-all duration-200">
                    <ArrowUpRight className="w-4 h-4 text-[#2540e8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                  </div>
                </a>
              </li>
            ))}
            <div className="h-px bg-[#a5c3e1]/25" />
          </ul>
        </div>
      </div>
    </section>
  );
}

export default WorkSection;
