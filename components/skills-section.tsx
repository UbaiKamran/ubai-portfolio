import type { CSSProperties } from "react";
import { Title } from "@/components/motion";

const SKILLS = [
  {
    group: "Language models",
    items: [
      "Retrieval-augmented generation",
      "hybrid and semantic search",
      "embeddings",
      "prompt design",
      "ChromaDB",
      "Sentence-Transformers",
      "LangChain",
      "Groq",
      "OpenRouter",
    ],
  },
  {
    group: "Machine learning",
    items: ["TensorFlow", "Keras", "PyTorch", "scikit-learn", "convolutional networks", "pandas", "NumPy", "Matplotlib"],
  },
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL", "C++"] },
  { group: "Web and APIs", items: ["FastAPI", "Next.js", "React", "Tailwind CSS", "Streamlit", "Selenium", "webhooks"] },
  { group: "Data and cloud", items: ["PostgreSQL", "Supabase", "SQLite", "AWS", "Vercel", "Git"] },
  {
    group: "Foundations",
    items: [
      "Data structures and algorithms",
      "statistics",
      "computer networks",
      "digital logic design",
      "SystemVerilog",
    ],
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 sm:py-32" aria-labelledby="skills-title">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <div className="self-start lg:sticky lg:top-28">
          <Title id="skills-title">What I work with</Title>
        </div>
        <dl>
          {SKILLS.map((row) => (
            <div key={row.group} data-reveal="row" className="rule grid gap-x-10 gap-y-1.5 py-6 sm:grid-cols-[12rem_1fr]">
              <dt className="text-xl font-semibold tracking-tight">{row.group}</dt>
              <dd className="max-w-[62ch] text-lg text-slate">
                {row.items.map((item, i) => (
                  <span key={item}>
                    <span className="focus-in" style={{ "--i": i } as CSSProperties}>
                      {item}
                    </span>
                    {i < row.items.length - 1 ? ", " : ""}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
