"use client";

import React, { useEffect, useRef } from "react";
import { ArrowUpRight, Mail, Phone, MapPin, Github, Linkedin, FileText } from "lucide-react";
import { ContactForm } from "@/components/contact-form";

interface ContactLink {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href: string | null;
}

const CONTACT_LINKS: ContactLink[] = [
  {
    icon: Phone,
    label: "DIRECT PHONE",
    value: "+92 331 8763517",
    href: "tel:+923318763517",
  },
  {
    icon: MapPin,
    label: "LOCATION / BASE",
    value: "Lahore, Pakistan (UTC+5)",
    href: null,
  },
  {
    icon: Github,
    label: "CODE REPOSITORIES",
    value: "github.com/UbaiKamran",
    href: "https://github.com/UbaiKamran",
  },
  {
    icon: Linkedin,
    label: "PROFESSIONAL NETWORK",
    value: "linkedin.com/in/ubai-kamran",
    href: "https://www.linkedin.com/in/ubai-kamran",
  },
];

export function ContactSection() {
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
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="bg-[#ffffff] relative overflow-hidden reveal-on-scroll border-t border-[#a5c3e1]/30"
      aria-label="Contact Ubai Mughal"
    >
      {/* Visual Texture: Faint Architectural Ring Motif */}
      <div className="absolute -right-20 -bottom-20 w-[450px] h-[450px] rounded-full border border-[#a5c3e1]/20 pointer-events-none opacity-50" />

      {/* Visual Texture: Massive Faint Ghost Number "05" */}
      <div 
        aria-hidden="true"
        className="absolute right-4 sm:right-12 top-10 sm:top-16 font-sans font-black text-[#0a0f18]/[0.03] select-none pointer-events-none tracking-tighter leading-none"
        style={{ fontSize: "clamp(80px, 14vw, 190px)" }}
      >
        05
      </div>

      <div className="relative max-w-6xl mx-auto px-6 sm:px-12 pt-16 sm:pt-20 md:pt-24 lg:pt-28 pb-12 sm:pb-16">
        {/* Section Metadata Header */}
        <div className="flex items-center gap-4 mb-8 sm:mb-10 lg:mb-12">
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#2540e8] font-semibold">
            05 // TRANSMISSION &amp; INQUIRY
          </span>
          <div className="flex-1 h-px bg-[#a5c3e1]/40" />
          <span className="font-mono text-[11px] text-[#2540e8] font-bold tracking-wider">
            [ CONTACT ]
          </span>
        </div>

        {/* Dramatic Section Heading */}
        <div className="mb-10 sm:mb-14 lg:mb-16">
          <h2 className="font-sans text-4xl sm:text-6xl md:text-7xl lg:text-[clamp(3.25rem,5.5vw,5.5rem)] font-black text-[#0a0f18] tracking-tighter leading-[0.94]">
            Contact<span className="text-[#2540e8]">.</span>
          </h2>
        </div>

        {/* Two-column layout: Statement & CTAs left, structured contact list right */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-10 lg:gap-14 items-start">
          {/* Left: Climax Statement & Primary Actions */}
          <div>
            <h3 className="font-sans text-2xl sm:text-3xl lg:text-[clamp(1.75rem,2.8vw,2.5rem)] font-black text-[#0a0f18] leading-[1.15] tracking-tight mb-6 sm:mb-8">
              If you&apos;re building something serious in AI, I want to be involved<span className="text-[#2540e8]">.</span>
            </h3>

            <p className="font-sans text-base sm:text-lg text-[#334155] leading-[1.75] mb-8 sm:mb-10 max-w-[54ch]">
              Whether you need a production RAG system, an LLM-powered application, or an AI engineer who ships — reach out. No introductory calls without context. Come with a problem.
            </p>

            <ContactForm />

            {/* Action Buttons: Accent Primary + Secondary Pill */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              {/* Primary Email CTA (Filled Accent Blue, Lowercase Email Display) */}
              <a
                href="mailto:ubaimughal186@gmail.com"
                className="inline-flex items-center gap-3 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#2540e8] hover:bg-[#1e34d0] text-white font-mono text-xs normal-case tracking-wide shadow-[0_8px_24px_rgba(37,64,232,0.28)] hover:shadow-[0_12px_32px_rgba(37,64,232,0.40)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 group"
                aria-label="Send email to Ubai Mughal"
              >
                <Mail className="w-4 h-4 text-white/90" />
                <span className="font-medium tracking-wide lowercase">ubaimughal186@gmail.com</span>
                <ArrowUpRight className="w-4 h-4 text-white/80 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </a>

              {/* Secondary Download CV Pill */}
              <a
                href="/cv.pdf"
                download
                className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full bg-white hover:bg-slate-50 text-[#0a0f18] font-mono text-xs uppercase tracking-wider border border-[#94b3d1]/60 shadow-[0_4px_14px_rgba(0,0,0,0.04)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 group"
                aria-label="Download Ubai Mughal CV"
              >
                <FileText className="w-4 h-4 text-[#2540e8]" />
                <span className="font-medium">Download CV</span>
              </a>
            </div>
          </div>

          {/* Right: Contact Details List with Accent Link Arrows */}
          <div className="flex flex-col justify-start">
            <ul className="space-y-0" role="list">
              {CONTACT_LINKS.map((item) => {
                const Icon = item.icon;
                const content = (
                  <div className="flex items-center gap-4 py-4 group -mx-3 px-3 rounded-xl hover:bg-[#2540e8]/[0.05] transition-colors duration-200">
                    <div className="w-9 h-9 rounded-full bg-[#edf5ff] border border-[#a5c3e1]/50 flex items-center justify-center flex-shrink-0 group-hover:border-[#2540e8]/40 transition-colors">
                      <Icon className="w-4 h-4 text-[#607d9b] group-hover:text-[#2540e8] transition-colors" />
                    </div>
                    <div className="min-w-0">
                      <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#607d9b] font-semibold block mb-0.5">
                        {item.label}
                      </span>
                      <span className="font-mono text-xs sm:text-sm text-[#0a0f18] font-medium group-hover:text-[#2540e8] transition-colors">
                        {item.value}
                      </span>
                    </div>
                    {item.href && (
                      <ArrowUpRight className="w-4 h-4 text-[#2540e8] ml-auto flex-shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                    )}
                  </div>
                );

                return (
                  <li key={item.label}>
                    <div className="h-px bg-[#a5c3e1]/35" />
                    {item.href ? (
                      <a 
                        href={item.href} 
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="block focus:outline-none"
                      >
                        {content}
                      </a>
                    ) : (
                      <div>{content}</div>
                    )}
                  </li>
                );
              })}
              <div className="h-px bg-[#a5c3e1]/35" />
            </ul>
          </div>
        </div>
      </div>

      {/* Editorial Minimal Footer with Low-Opacity Accent Top Border */}
      <footer className="relative max-w-6xl mx-auto px-6 sm:px-12 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#2540e8]/25">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2540e8]" />
          <span className="font-mono text-[11px] text-[#0a0f18] font-medium tracking-wider">
            © 2026 UBAI MUGHAL
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#607d9b]">
          BS AI · UET LAHORE · ALL RIGHTS RESERVED
        </span>
      </footer>
    </section>
  );
}

export default ContactSection;
