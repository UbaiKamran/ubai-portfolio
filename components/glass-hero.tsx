import { getImageProps } from "next/image";
import { HeroLens } from "@/components/hero-lens";

/** Matches the "wide" screen in tailwind.config.ts. */
const WIDE = "(min-width: 640px) and (orientation: landscape)";

/** One picture element, so a device only downloads the crop it needs. */
function Portrait({ layer, alt, priority }: { layer: "base" | "reveal"; alt: string; priority?: boolean }) {
  const common = { alt, sizes: "100vw", quality: 85, loading: "eager" as const };
  const { props: wide } = getImageProps({
    ...common,
    src: `/images/${layer}-desktop.webp`,
    width: 1672,
    height: 941,
  });
  const { props: tall } = getImageProps({
    ...common,
    src: `/images/${layer}-mobile.webp`,
    width: 809,
    height: 1438,
    fetchPriority: priority ? "high" : "low",
  });

  return (
    <picture>
      <source media={WIDE} srcSet={wide.srcSet} sizes="100vw" />
      {/* eslint-disable-next-line @next/next/no-img-element -- props come from next/image */}
      <img {...tall} alt={alt} className="hero-photo" draggable={false} />
    </picture>
  );
}

export function GlassHero() {
  return (
    <section id="hero" className="hero" aria-label="Introduction">
      <Portrait layer="base" alt="Ubai Kamran in a red hoodie, eyes closed, face tilted up" priority />
      <HeroLens>
        <Portrait layer="reveal" alt="" />
      </HeroLens>
      <div className="hero-ring" aria-hidden="true" />

      <div className="absolute inset-x-0 bottom-0 pb-8 sm:pb-12 lg:pb-16 text-white wide:text-ink">
        <div className="hero-shade" aria-hidden="true" />
        <div className="wrap relative">
          <div className="max-w-[34rem] wide:max-w-[40vw] xl:wide:max-w-[36rem]">
            <h1 className="text-[clamp(2.5rem,12vw,4.5rem)] wide:text-[clamp(3rem,6.6vw,7rem)] font-[660] [font-stretch:114%] leading-[0.92] tracking-[-0.045em]">
              Ubai Kamran
            </h1>
            <p className="mt-4 lg:mt-6 text-lg sm:text-xl lg:text-[1.375rem] leading-snug font-medium text-balance">
              I build AI applications that show where their answers come from.
            </p>
            <p className="mt-2 text-base leading-snug">
              AI/ML engineer, studying Artificial Intelligence at UET Lahore.
            </p>
            <div className="mt-6 lg:mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="#work"
                className="btn bg-white text-ink hover:bg-mist wide:bg-hoodie wide:text-white wide:hover:bg-ink"
              >
                See my work
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center font-semibold underline decoration-2 underline-offset-[0.3em]"
              >
                Get in touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
