import { Title } from "@/components/motion";
import { SkillsList } from "@/components/skills-list";

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 sm:py-32" aria-labelledby="skills-title">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <div className="self-start lg:sticky lg:top-28">
          <Title id="skills-title">What I work with</Title>
          <p data-reveal className="needs-scripts mt-6 max-w-[34ch] text-balance text-lg text-slate">
            Pick an underlined skill to see where I used it.
          </p>
        </div>
        <SkillsList />
      </div>
    </section>
  );
}
