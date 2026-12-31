"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { ask, mark, PASSAGES, type Passage } from "@/lib/search";
import { showOnPage } from "@/lib/spotlight";

const SUGGESTIONS = [
  "Has he worked with AWS?",
  "How accurate is Dr. Leaf?",
  "Can cashiers see cost prices?",
  "Can I hire him?",
  "What is his favourite food?",
];

const NOTHING = ask("");

function Marked({ text, terms }: { text: string; terms: Set<string> }) {
  return mark(text, terms).map((part, i) => (part.hit ? <mark key={i}>{part.text}</mark> : part.text));
}

function ShowButton({ passage, className }: { passage: Passage; className: string }) {
  return (
    <button type="button" onClick={() => showOnPage(passage)} className={className}>
      Show me where<span className="sr-only">: {passage.source}</span>
    </button>
  );
}

export function AskPage() {
  const [question, setQuestion] = useState("");
  const [spoken, setSpoken] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const deferred = useDeferredValue(question);
  const answer = useMemo(() => (deferred.trim() ? ask(deferred) : NOTHING), [deferred]);
  const first = answer.best.length ? PASSAGES[answer.best[0]] : null;

  const change = (value: string) => {
    touched.current = true;
    setQuestion(value);
  };

  // Answers the first suggestion when the section arrives, so there is something to look at.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (!touched.current) setQuestion(SUGGESTIONS[0]);
      },
      { rootMargin: "0px 0px -30% 0px" },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // Screen readers hear the result once typing pauses, not on every key.
  useEffect(() => {
    if (!touched.current) return;
    const timer = window.setTimeout(() => {
      if (!answer.asked) setSpoken("");
      else setSpoken(first ? `From ${first.source}: ${first.text}` : "This page doesn’t say.");
    }, 700);
    return () => window.clearTimeout(timer);
  }, [answer, first]);

  return (
    <div ref={rootRef} className="mt-12">
      <form role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="ask-input" className="font-semibold">
          Your question
        </label>
        <input
          id="ask-input"
          type="search"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="search"
          maxLength={120}
          value={question}
          onChange={(e) => change(e.target.value)}
          onFocus={(e) => e.target.select()}
          className="ask-input"
        />
      </form>
      <ul className="mt-4 flex flex-wrap gap-x-6" aria-label="Example questions">
        {SUGGESTIONS.map((text) => (
          <li key={text}>
            <button
              type="button"
              onClick={() => change(text)}
              aria-pressed={question === text}
              className="suggestion inline-flex min-h-11 items-center text-left font-medium"
            >
              {text}
            </button>
          </li>
        ))}
      </ul>

      <div className="bars-frame mt-8" aria-hidden="true">
        <div className="bars">
          {PASSAGES.map((passage, i) => (
            <span
              key={i}
              data-best={answer.best[0] === i || undefined}
              style={{ "--s": answer.scores[i], "--i": i } as CSSProperties}
            />
          ))}
        </div>
        <div
          className="bars-pin"
          data-on={!!first || undefined}
          style={{ "--x": first ? ((answer.best[0] + 0.5) / PASSAGES.length) * 100 : 0 } as CSSProperties}
        >
          {first?.source}
        </div>
      </div>
      <p className="mt-3 text-base">
        {PASSAGES.length} passages in page order. The taller the bar, the better it matches.
      </p>

      <div className="mt-8 min-h-[24rem] sm:min-h-[19rem]">
        {first && (
          <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[1.55fr_1fr]">
            <figure key={answer.best[0]} className="answer">
              <blockquote className="text-[clamp(1.375rem,2.3vw,2rem)] font-medium leading-[1.35] tracking-[-0.015em]">
                <Marked text={first.text} terms={answer.terms} />
              </blockquote>
              <figcaption className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <ShowButton passage={first} className="btn btn-ink" />
                <span>
                  From <strong className="font-semibold">{first.source}</strong>
                </span>
              </figcaption>
            </figure>
            {answer.best.length > 1 && (
              <div>
                <h3 className="font-semibold">Also matches</h3>
                <ul className="mt-3">
                  {answer.best.slice(1).map((i) => (
                    <li key={i} className="rule py-4">
                      <p className="line-clamp-3 text-base">
                        <Marked text={PASSAGES[i].text} terms={answer.terms} />
                      </p>
                      <p className="mt-1 flex flex-wrap items-center justify-between gap-x-6 text-base">
                        <span className="font-semibold">{PASSAGES[i].source}</span>
                        <ShowButton passage={PASSAGES[i]} className="link inline-flex min-h-11 items-center" />
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
        {answer.asked && !first && (
          <div className="answer max-w-[52rem]">
            <p className="text-[clamp(1.375rem,2.3vw,2rem)] font-medium leading-[1.35] tracking-[-0.015em]">
              This page doesn’t say.
            </p>
            <p className="mt-4 max-w-[56ch] text-lg">
              {answer.missing.length > 0 && (
                <>Nothing here mentions {answer.missing.map((word) => `“${word}”`).join(" or ")}. </>
              )}
              Better no answer than a made-up one. You can{" "}
              <a href="#contact" className="link">
                ask me directly
              </a>
              .
            </p>
          </div>
        )}
      </div>
      <p className="sr-only" role="status">
        {spoken}
      </p>
    </div>
  );
}
