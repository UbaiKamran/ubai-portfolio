import { Ring, ScrollText, Title } from "@/components/motion";
import { ABOUT } from "@/lib/about";

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-clip py-24 sm:py-36" aria-labelledby="about-title">
      <Ring className="-right-40 top-1/2 hidden w-[36rem] text-wall xl:block" />
      <div className="wrap relative">
        <Title id="about-title">About me</Title>
        <div className="mt-10 max-w-[52rem] space-y-6 text-[clamp(1.375rem,2.5vw,2.125rem)] font-medium leading-[1.35] tracking-[-0.015em]">
          <ScrollText id="about-lead">{ABOUT.lead}</ScrollText>
          <ScrollText id="about-belief">{ABOUT.belief}</ScrollText>
        </div>
        <div data-reveal>
          <p id="about-now" className="mt-8 max-w-[56ch] text-lg text-slate">{ABOUT.now}</p>
          <a href="/cv.pdf" download="Ubai-Kamran-CV.pdf" className="btn btn-red mt-9">
            Download my CV (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
