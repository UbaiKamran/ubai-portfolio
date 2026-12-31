"use client";

import { useState, type CSSProperties } from "react";
import { placesFor, SKILLS, type Skill } from "@/lib/skills";

export function SkillsList() {
  const [picked, setPicked] = useState("");
  /** Kept while a panel closes, so its text doesn't vanish early. */
  const [last, setLast] = useState<Record<string, Skill>>({});

  const pick = (row: string, skill: Skill) => {
    setPicked((current) => (current === skill.name ? "" : skill.name));
    setLast((current) => ({ ...current, [row]: skill }));
  };

  return (
    <dl>
      {SKILLS.map((row) => {
        const open = row.items.some((item) => item.name === picked);
        const shown = last[row.id];
        return (
          <div
            key={row.id}
            id={row.id}
            data-reveal="row"
            className="rule grid gap-x-10 gap-y-1.5 py-6 sm:grid-cols-[12rem_1fr]"
          >
            <dt className="text-xl font-semibold tracking-tight">{row.group}</dt>
            <dd className="max-w-[62ch] text-lg leading-loose text-slate">
              {row.items.map((item, i) => (
                <span key={item.name}>
                  <span className="focus-in" style={{ "--i": i } as CSSProperties}>
                    {item.usedIn ? (
                      <button
                        type="button"
                        onClick={() => pick(row.id, item)}
                        aria-expanded={picked === item.name}
                        aria-controls={`${row.id}-places`}
                        className="skill"
                      >
                        {item.name}
                      </button>
                    ) : (
                      item.name
                    )}
                  </span>
                  {i < row.items.length - 1 ? ", " : ""}
                </span>
              ))}
              <div id={`${row.id}-places`} className="places" data-open={open || undefined}>
                <div>
                  {shown && (
                    <p key={shown.name} className="places-in pt-3 text-base text-ink">
                      <span className="font-semibold">{shown.name}</span> in{" "}
                      {placesFor(shown).map((place, i, all) => (
                        <span key={place.href}>
                          {i > 0 && (i === all.length - 1 ? " and " : ", ")}
                          <a
                            href={place.href}
                            {...(place.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            className="link"
                          >
                            {place.label}
                          </a>
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              </div>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
