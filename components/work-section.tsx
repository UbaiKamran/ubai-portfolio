import { Fragment, type CSSProperties } from "react";
import { LookInside } from "@/components/look-inside";
import { Title } from "@/components/motion";
import { WorkStage } from "@/components/work-stage";
import { FEATURED, MORE } from "@/lib/projects";

const external = { target: "_blank", rel: "noopener noreferrer" };

export function WorkSection() {
  return (
    <section id="work" className="work py-24 sm:py-32" aria-labelledby="work-title">
      <div className="wrap">
        <Title id="work-title">Featured work</Title>

        <div className="work-grid mt-14">
          <nav className="work-index" aria-label="Featured projects">
            <ul>
              {FEATURED.map((project, i) => (
                <li key={project.slug}>
                  <a href={`#work-${project.slug}`} aria-current={i === 0 ? "true" : undefined}>
                    {project.short}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {FEATURED.map((project, i) => (
            <Fragment key={project.slug}>
              <div
                id={`inside-${project.slug}`}
                data-reveal="lens"
                data-active={i === 0 ? "" : undefined}
                className="work-picture"
              >
                <LookInside
                  slug={project.slug}
                  title={project.title}
                  image={project.image}
                  inside={project.inside}
                  link={project.links[0]}
                />
              </div>
              <article
                id={`work-${project.slug}`}
                data-tint={project.tint}
                style={{ "--row": i + 1 } as CSSProperties}
                className="work-copy"
              >
                <div data-reveal data-spot>
                  <h3 className="subtitle">
                    <a
                      href={project.links[0].href}
                      {...external}
                      className="decoration-hoodie decoration-2 underline-offset-[0.2em] hover:underline"
                    >
                      {project.title}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </h3>
                  <p className="mt-4 max-w-[58ch] text-slate">{project.description}</p>
                  <p className="mt-4 max-w-[58ch] text-base">
                    <span className="font-semibold">Built with</span> {project.stack}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-2">
                    {project.links.map((link) => (
                      <li key={link.href}>
                        <a href={link.href} {...external} className="link inline-flex min-h-11 items-center">
                          {link.label}
                          <span className="sr-only"> for {project.title}, opens in a new tab</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Fragment>
          ))}
        </div>
        <WorkStage />

        <h3 className="subtitle mt-24 lg:mt-32" data-reveal>
          More projects
        </h3>
        <ul className="mt-8">
          {MORE.map((project) => (
            <li key={project.title} id={`work-${project.slug}`} data-reveal="row" className="rule">
              <a
                href={project.link.href}
                {...(project.link.href.startsWith("#") ? {} : external)}
                className="group grid gap-x-10 gap-y-1 py-6 transition-[background-color,padding] duration-300 ease-lens hover:bg-paper md:grid-cols-[15rem_1fr_11rem] md:items-baseline md:hover:px-5"
              >
                <span className="text-xl font-semibold tracking-tight">{project.title}</span>
                <span className="max-w-[64ch] text-slate">{project.description}</span>
                <span className="link mt-2 justify-self-start group-hover:text-hoodie md:mt-0 md:justify-self-end">
                  {project.link.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
