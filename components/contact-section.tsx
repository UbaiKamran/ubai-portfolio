import { ContactForm } from "@/components/contact-form";
import { CopyEmail, LahoreTime } from "@/components/contact-extras";
import { Ring, Title } from "@/components/motion";
import { SITE } from "@/lib/site";

const LINKS = [
  { label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { label: "Phone", value: SITE.phone.label, href: SITE.phone.href },
  { label: "GitHub", value: "UbaiKamran", href: SITE.github },
  { label: "LinkedIn", value: "ubai-kamran", href: SITE.linkedin },
];

export function ContactSection() {
  return (
    <section id="contact" className="relative overflow-clip bg-hoodie text-white" aria-labelledby="contact-title">
      <Ring className="-bottom-40 -right-40 hidden w-[42rem] text-white/50 lg:block" />
      <div className="wrap relative grid gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <div>
          <Title id="contact-title">Building something serious in AI? I want to be involved.</Title>
          <p data-reveal className="mt-7 max-w-[48ch] text-lg sm:text-xl sm:leading-relaxed">
            Tell me the problem you’re trying to solve and what you have so far. I’m in Lahore, Pakistan
            (UTC+5), and open to collaboration. <LahoreTime />
          </p>
          <dl id="contact-links" className="mt-10 max-w-md">
            {LINKS.map((link) => (
              <div key={link.label} data-reveal="row" className="rule grid grid-cols-[4.5rem_1fr_auto] sm:grid-cols-[6rem_1fr_auto] items-center">
                <dt>{link.label}</dt>
                <dd className="min-w-0">
                  <a
                    href={link.href}
                    {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex min-h-12 items-center text-[0.9375rem] font-semibold decoration-white decoration-2 underline-offset-[0.3em] hover:underline sm:text-[length:inherit] [overflow-wrap:anywhere]"
                  >
                    {link.value}
                  </a>
                </dd>
                {link.label === "Email" && <CopyEmail />}
              </div>
            ))}
          </dl>
        </div>

        <div data-reveal className="self-start rounded-2xl bg-paper p-6 text-ink sm:p-9">
          <ContactForm />
        </div>
      </div>

      <footer className="wrap relative pb-8">
        <p className="flex flex-wrap items-center justify-between gap-x-8 text-base">
          © {new Date().getFullYear()} {SITE.name}
          <a
            href="#hero"
            className="inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-[0.3em]"
          >
            Back to the top
          </a>
        </p>
      </footer>
    </section>
  );
}
