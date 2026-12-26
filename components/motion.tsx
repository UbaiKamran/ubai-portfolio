import type { CSSProperties } from "react";

const at = (vars: Record<string, number>) => vars as CSSProperties;

/** Section heading whose words rise into place when it scrolls into view. */
export function Title({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="title" data-reveal="title">
      {children.split(" ").map((word, i) => (
        <span key={i}>
          <span className="word">
            <span className="word-in" style={at({ "--i": i })}>
              {word}
            </span>
          </span>{" "}
        </span>
      ))}
    </h2>
  );
}

/** Text that darkens word by word as the reader scrolls through it. */
export function ScrollText({ children, className = "" }: { children: string; className?: string }) {
  const words = children.split(" ");
  return (
    <p className={`scroll-text ${className}`}>
      {words.map((word, i) => (
        <span key={i} style={at({ "--n": i / words.length })}>
          {word}{" "}
        </span>
      ))}
    </p>
  );
}

/** The hero's rotating ring, reused behind other sections. */
export function Ring({ className = "" }: { className?: string }) {
  return <div className={`orbit ${className}`} aria-hidden="true" />;
}
