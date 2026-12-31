import { ABOUT } from "@/lib/about";
import { CERTIFICATES } from "@/lib/certificates";
import { EDUCATION, EXPERIENCE } from "@/lib/experience";
import { FEATURED, MORE } from "@/lib/projects";
import { SITE } from "@/lib/site";
import { SKILLS } from "@/lib/skills";

/**
 * The search behind "Ask this page". It ranks every passage on the site with BM25,
 * the same keyword formula search engines use, and runs entirely in the browser.
 * It reads the same data files as the sections do, so it can't drift from the page.
 */
export interface Passage {
  text: string;
  source: string;
  /** Element to scroll to. */
  target: string;
  /** Set when the passage sits behind a project's "Look inside" button. */
  inside?: string;
}

/** `also` holds words people might use that the passage itself doesn't. */
type Entry = Passage & { also?: string };

const ENTRIES: Entry[] = [
  { text: ABOUT.lead, source: "About me", target: "about-lead", also: "who background student" },
  { text: ABOUT.belief, source: "About me", target: "about-belief" },
  { text: ABOUT.now, source: "About me", target: "about-now", also: "currently studying hire available" },
  ...EDUCATION.map((e) => ({
    text: `${e.title}, ${e.place}. ${e.detail}.`,
    source: "Education",
    target: e.id,
    also: "study studied degree university college marks",
  })),
  ...EXPERIENCE.map((e) => ({
    text: `${e.title}, ${e.place}. ${e.detail}.`,
    source: "Experience",
    target: e.id,
    also: "internship job worked company",
  })),
  ...SKILLS.map((row) => ({
    text: `${row.items.map((item) => item.name).join(", ")}.`,
    source: `Skills, ${row.group}`,
    target: row.id,
    also: "know tools technologies programming",
  })),
  ...FEATURED.flatMap((p) => [
    {
      text: p.description,
      source: p.title,
      target: `work-${p.slug}`,
      also: "project app accurate accuracy",
    },
    { text: `Built with ${p.stack}.`, source: p.title, target: `work-${p.slug}`, also: "projects use stack" },
    ...p.inside.points.map((text) => ({
      text,
      source: `${p.title}, ${p.inside.heading}`,
      target: `work-${p.slug}`,
      inside: p.slug,
    })),
  ]),
  ...MORE.map((p) => ({ text: p.description, source: p.title, target: `work-${p.slug}`, also: "project" })),
  ...CERTIFICATES.map((c) => ({
    text: `${c.title}, ${c.issuer}, ${c.date}. ${c.note}`,
    source: "Certifications",
    target: c.id,
    also: "certificate certified course",
  })),
  {
    text: `Email ${SITE.email} or call ${SITE.phone.label}. I’m in Lahore, Pakistan (UTC+5), and open to collaboration.`,
    source: "Contact",
    target: "contact-links",
    also: "contact reach hire available phone number message live based located location city country timezone",
  },
];

export const PASSAGES: Passage[] = ENTRIES;

const IGNORED = new Set(
  "a an and any are as at be been but by can could did do does for from had has have he her him his how i if in is it its me much many my of on or our she so some tell that the their them there these they this to ubai ubai’s kamran was we were what when which who whom whose why will with would you your about work know where get like make making stop up".split(
    " ",
  ),
);

/** Small on purpose: just enough for "projects" to meet "project" and "learning" to meet "learn". */
function stem(word: string) {
  if (word.length > 5 && word.endsWith("ing")) return word.slice(0, -3);
  if (word.length > 4 && word.endsWith("ies")) return `${word.slice(0, -3)}y`;
  if (word.length > 4 && word.endsWith("ed")) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
}

const WORD = /[a-z0-9]+(?:[.@+’'-]*[a-z0-9]+)*\+*/gi;
/** "Next.js" and "nextjs" are the same word, and so are "J.A.R.V.I.S" and "jarvis". */
const normal = (word: string) => stem(word.toLowerCase().replace(/[’']s$/, "").replace(/[.’']/g, ""));

function words(text: string) {
  // Hyphenated words count whole and in parts: "scikit-learn", "scikit", "learn".
  return (text.match(WORD) ?? []).flatMap((word) =>
    word.includes("-") ? [normal(word), ...word.split("-").filter(Boolean).map(normal)] : [normal(word)],
  );
}

const K = 1.2;
const B = 0.6;

const DOCS = ENTRIES.map(({ text, source, also = "" }) => {
  const counts = new Map<string, number>();
  const all = [...words(text), ...words(source), ...words(source), ...words(also)];
  for (const word of all) counts.set(word, (counts.get(word) ?? 0) + 1);
  return { counts, length: all.length };
});
const AVERAGE = DOCS.reduce((sum, doc) => sum + doc.length, 0) / DOCS.length;
const FOUND_IN = new Map<string, number>();
for (const doc of DOCS) doc.counts.forEach((_, word) => FOUND_IN.set(word, (FOUND_IN.get(word) ?? 0) + 1));
const VOCABULARY = Array.from(FOUND_IN.keys());

const rarity = (word: string) => {
  const n = FOUND_IN.get(word) ?? 0;
  return Math.log(1 + (DOCS.length - n + 0.5) / (n + 0.5));
};

export interface Answer {
  /** One score per passage, from 0 to 1, in page order. */
  scores: number[];
  /** Passages worth showing, best first. Empty when the page doesn't cover the question. */
  best: number[];
  /** Words to highlight, in the form `matches` compares. */
  terms: Set<string>;
  /** Question words that appear nowhere on the page. */
  missing: string[];
  asked: boolean;
}

export function ask(question: string): Answer {
  const raw = (question.match(WORD) ?? []).filter((word) => !IGNORED.has(word.toLowerCase()));
  const terms = new Set<string>();
  const missing: string[] = [];
  /** Each question word becomes the page words it matches. */
  const groups: { options: string[]; weight: number }[] = [];

  raw.forEach((word, i) => {
    const key = normal(word);
    if (terms.has(key)) return;
    let options = FOUND_IN.has(key) ? [key] : [];
    // While someone is still typing, "proj" already finds "project".
    if (!options.length && key.length > 2 && (i === raw.length - 1 || key.length > 4)) {
      options = VOCABULARY.filter((known) => known.startsWith(key));
    }
    if (!options.length) missing.push(word);
    options.forEach((option) => terms.add(option));
    groups.push({ options, weight: options.length ? Math.max(...options.map(rarity)) : rarity("") });
  });

  const wanted = groups.reduce((sum, group) => sum + group.weight, 0);
  const points = DOCS.map((doc) => {
    let score = 0;
    let covered = 0;
    for (const { options, weight } of groups) {
      let top = 0;
      for (const word of options) {
        const n = doc.counts.get(word);
        if (n) top = Math.max(top, (rarity(word) * n * (K + 1)) / (n + K * (1 - B + (B * doc.length) / AVERAGE)));
      }
      if (top) covered += weight;
      score += top;
    }
    return { score, covered: wanted ? covered / wanted : 0 };
  });

  const highest = Math.max(...points.map((p) => p.score));
  const best = points
    .map((p, i) => ({ ...p, i }))
    .filter((p) => p.score > 0 && p.covered >= 0.45 && p.score >= highest * 0.5)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((p) => p.i);

  return {
    scores: points.map((p) => (highest ? p.score / highest : 0)),
    best,
    terms,
    missing,
    asked: groups.length > 0,
  };
}

/** Splits a passage so the words that matched can be marked. */
export function mark(text: string, terms: Set<string>) {
  const parts: { text: string; hit: boolean }[] = [];
  let last = 0;
  for (const match of Array.from(text.matchAll(WORD))) {
    if (!words(match[0]).some((word) => terms.has(word))) continue;
    if (match.index > last) parts.push({ text: text.slice(last, match.index), hit: false });
    parts.push({ text: match[0], hit: true });
    last = match.index + match[0].length;
  }
  parts.push({ text: text.slice(last), hit: false });
  return parts;
}
