"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import type { FeaturedProject } from "@/lib/projects";
import { OPEN_INSIDE } from "@/lib/spotlight";

/** A screenshot that opens, lens-style, to show how the project works. */
type Props = Pick<FeaturedProject, "slug" | "title" | "image" | "inside"> & { link: FeaturedProject["links"][number] };

export function LookInside({ slug, title, image, inside, link }: Props) {
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState({ x: "50%", y: "100%" });
  const frameRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const List = inside.ordered ? "ol" : "ul";

  // "Ask this page" opens this view when the answer is behind the button.
  useEffect(() => {
    const onOpen = (e: Event) => {
      if ((e as CustomEvent<string>).detail === slug) setOpen(true);
    };
    window.addEventListener(OPEN_INSIDE, onOpen);
    return () => window.removeEventListener(OPEN_INSIDE, onOpen);
  }, [slug]);

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const frame = frameRef.current?.getBoundingClientRect();
    const button = e.currentTarget.getBoundingClientRect();
    if (frame) {
      setOrigin({
        x: `${button.left + button.width / 2 - frame.left}px`,
        y: `${button.top + button.height / 2 - frame.top}px`,
      });
    }
    setOpen((value) => !value);
  };

  return (
    <div ref={frameRef} className="relative grid overflow-hidden rounded-2xl bg-ink">
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${title}: ${link.label}, opens in a new tab`}
        tabIndex={open ? -1 : undefined}
        className="group relative col-start-1 row-start-1 block aspect-[16/10] self-start overflow-hidden rounded-2xl focus-visible:-outline-offset-4 focus-visible:outline-hoodie"
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1344px) 740px, (min-width: 1024px) 57vw, 100vw"
          className="object-cover object-top transition-transform duration-700 ease-lens group-hover:scale-[1.03]"
        />
      </a>

      <div
        id={id}
        data-open={open}
        style={{ "--x": origin.x, "--y": origin.y } as React.CSSProperties}
        className="inside col-start-1 row-start-1 bg-ink p-6 pb-24 text-white sm:p-9 sm:pb-24"
      >
        <h4 className="text-xl font-semibold leading-tight tracking-tight sm:text-2xl">{inside.heading}</h4>
        <List
          className={`mt-5 max-w-[60ch] space-y-3 pl-5 text-base leading-normal text-white/90 marker:font-semibold marker:text-wall ${
            inside.ordered ? "list-decimal" : "list-disc"
          }`}
        >
          {inside.points.map((point) => (
            <li key={point} className="pl-1.5">
              {point}
            </li>
          ))}
        </List>
      </div>

      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={id}
        className="btn absolute bottom-4 right-4 z-10 bg-white text-ink shadow-[0_2px_14px_rgba(21,26,45,0.35)] hover:bg-mist focus-visible:outline-hoodie"
      >
        {open ? "Close" : "Look inside"}
        <span className="sr-only"> {title}</span>
      </button>
    </div>
  );
}
