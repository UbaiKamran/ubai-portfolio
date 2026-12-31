import { SiteHeader } from "@/components/site-header";
import { GlassHero } from "@/components/glass-hero";
import { AboutSection } from "@/components/about-section";
import { AskSection } from "@/components/ask-section";
import { EducationSection } from "@/components/education-section";
import { SkillsSection } from "@/components/skills-section";
import { WorkSection } from "@/components/work-section";
import { CertificatesSection } from "@/components/certificates-section";
import { ContactSection } from "@/components/contact-section";
import { RevealObserver } from "@/components/reveal-observer";

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <GlassHero />
        <AboutSection />
        <AskSection />
        <EducationSection />
        <SkillsSection />
        <WorkSection />
        <CertificatesSection />
        <ContactSection />
      </main>
      <RevealObserver />
    </>
  );
}
