import { GlassHero } from "@/components/glass-hero";
import { AboutSection } from "@/components/about-section";
import { EducationSection } from "@/components/education-section";
import { SkillsSection } from "@/components/skills-section";
import { WorkSection } from "@/components/work-section";
import { ContactSection } from "@/components/contact-section";

export default function Page() {
  return (
    <main className="min-h-[100dvh] w-full bg-[#edf5ff] overflow-x-hidden">
      <GlassHero />
      <AboutSection />
      <EducationSection />
      <SkillsSection />
      <WorkSection />
      <ContactSection />
    </main>
  );
}
