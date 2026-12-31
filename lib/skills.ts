import { EXPERIENCE } from "@/lib/experience";
import { FEATURED, MORE } from "@/lib/projects";

/** Where a skill was used: a project's slug, "site" for this website, or an id from lib/experience.ts. */
type Place = string;

export interface Skill {
  name: string;
  usedIn?: Place[];
}

export const SKILLS: { id: string; group: string; items: Skill[] }[] = [
  {
    id: "skills-language-models",
    group: "Language models",
    items: [
      { name: "Retrieval-augmented generation", usedIn: ["uet-rag", "lead-chatbot", "business-chatbot"] },
      { name: "hybrid and semantic search", usedIn: ["uet-rag"] },
      { name: "embeddings", usedIn: ["uet-rag", "lead-chatbot"] },
      { name: "prompt design", usedIn: ["uet-rag", "lead-chatbot", "jarvis"] },
      { name: "ChromaDB", usedIn: ["uet-rag", "lead-chatbot", "business-chatbot"] },
      { name: "Sentence-Transformers", usedIn: ["uet-rag"] },
      { name: "LangChain" },
      { name: "Groq", usedIn: ["uet-rag", "lead-chatbot", "jarvis", "business-chatbot", "whatsapp-bot"] },
      { name: "OpenRouter", usedIn: ["jarvis", "web-scraper"] },
    ],
  },
  {
    id: "skills-machine-learning",
    group: "Machine learning",
    items: [
      { name: "TensorFlow", usedIn: ["eyescan"] },
      { name: "Keras", usedIn: ["eyescan"] },
      { name: "PyTorch" },
      { name: "scikit-learn", usedIn: ["dr-leaf", "price-predictor"] },
      { name: "convolutional networks", usedIn: ["eyescan"] },
      { name: "pandas", usedIn: ["web-scraper", "price-predictor"] },
      { name: "NumPy", usedIn: ["uet-rag", "eyescan", "price-predictor"] },
      { name: "Matplotlib", usedIn: ["price-predictor"] },
    ],
  },
  {
    id: "skills-languages",
    group: "Languages",
    items: [
      { name: "Python", usedIn: ["uet-rag", "lead-chatbot", "dr-leaf", "queueless", "jarvis"] },
      { name: "TypeScript", usedIn: ["metro-pos", "site"] },
      { name: "JavaScript", usedIn: ["lead-chatbot", "queueless", "jarvis"] },
      { name: "SQL", usedIn: ["metro-pos", "queueless"] },
      { name: "C++" },
    ],
  },
  {
    id: "skills-web",
    group: "Web and APIs",
    items: [
      { name: "FastAPI", usedIn: ["lead-chatbot", "dr-leaf", "queueless", "jarvis", "business-chatbot"] },
      { name: "Next.js", usedIn: ["metro-pos", "site"] },
      { name: "React", usedIn: ["metro-pos", "site"] },
      { name: "Tailwind CSS", usedIn: ["site"] },
      { name: "Streamlit", usedIn: ["uet-rag", "eyescan", "web-scraper", "price-predictor"] },
      { name: "Selenium", usedIn: ["web-scraper"] },
      { name: "webhooks", usedIn: ["whatsapp-bot"] },
    ],
  },
  {
    id: "skills-data",
    group: "Data and cloud",
    items: [
      { name: "PostgreSQL", usedIn: ["metro-pos"] },
      { name: "Supabase", usedIn: ["metro-pos"] },
      { name: "SQLite", usedIn: ["queueless"] },
      { name: "AWS", usedIn: ["exp-aws"] },
      { name: "Vercel", usedIn: ["lead-chatbot", "dr-leaf", "queueless", "metro-pos", "jarvis", "web-scraper", "site"] },
      { name: "Git" },
    ],
  },
  {
    id: "skills-foundations",
    group: "Foundations",
    items: [
      { name: "Data structures and algorithms" },
      { name: "statistics" },
      { name: "computer networks" },
      { name: "digital logic design" },
      { name: "SystemVerilog" },
    ],
  },
];

const PLACES: Record<string, { label: string; href: string }> = {
  site: { label: "this website", href: "https://github.com/UbaiKamran/ubai-portfolio" },
};
for (const { slug, title } of [...FEATURED, ...MORE]) PLACES[slug] = { label: title, href: `#work-${slug}` };
for (const { id, title, place } of EXPERIENCE) PLACES[id] = { label: `${title}, ${place}`, href: `#${id}` };

export const placesFor = (skill: Skill) => (skill.usedIn ?? []).map((key) => PLACES[key]);
