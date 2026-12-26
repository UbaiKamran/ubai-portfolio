export interface FeaturedProject {
  title: string;
  description: string;
  stack: string;
  image: { src: string; alt: string };
  inside: { heading: string; ordered: boolean; points: string[] };
  links: { label: string; href: string }[];
}

export const FEATURED: FeaturedProject[] = [
  {
    title: "UET RAG Assistant",
    description:
      "Ask about UET Lahore’s 251-page undergraduate prospectus and get an answer with its section and page number. If the prospectus doesn’t say, neither does the bot. It took more than 50 questions in its first 24 hours.",
    stack: "Python, ChromaDB, Sentence-Transformers, Groq, Streamlit",
    image: {
      src: "/images/work/uet-guidance.webp",
      alt: "The chatbot’s opening screen: “Ask the UET prospectus anything”, above a ruler that marks the prospectus’s 251 pages by section",
    },
    inside: {
      heading: "How a question becomes an answer",
      ordered: true,
      points: [
        "The prospectus is split along its own headings, so each passage stays on one topic.",
        "ChromaDB finds the closest passages. Ones that match the department or programme you named move up.",
        "The best five go to a language model with one rule: use nothing else.",
        "Every claim comes back with its section and page. If two pages disagree, it shows you both.",
      ],
    },
    links: [
      { label: "Try the live demo", href: "https://uet-rag-assistant.streamlit.app/" },
      { label: "View code", href: "https://github.com/UbaiKamran/UET-RAG-Assistant" },
    ],
  },
  {
    title: "QueueLess",
    description:
      "Queue management for banks, hospitals and universities. One tap gets you a ticket, then you can wait anywhere and watch your place on your phone. It began as a two-hour prototype by team We4 at the Cloud Forge AI Hackathon ’26.",
    stack: "Python, FastAPI, SQLite, JavaScript",
    image: {
      src: "/images/work/queueless.webp",
      alt: "The QueueLess start page, with a different design for its bank, hospital and campus editions",
    },
    inside: {
      heading: "How the line stays fair",
      ordered: true,
      points: [
        "One tap creates the ticket. There is no form and no sign-up.",
        "Urgent people go sooner, but everyone has a target wait, so nobody is forgotten.",
        "Your wait is a range, such as 13 to 20 minutes, based on how fast the open counters are working.",
        "Managers see which counter to open next, and how much time it would save.",
      ],
    },
    links: [
      { label: "Open the live app", href: "https://queuelessapp.vercel.app" },
      { label: "View code", href: "https://github.com/UbaiKamran/Queueless" },
    ],
  },
  {
    title: "Metro POS",
    description:
      "Point of sale, stock and accounts for retail shops in one web app. Scan, sell and print the receipt, then see profit, credit and low stock on the dashboard. Admins and cashiers each get their own access.",
    stack: "Next.js, React, TypeScript, Supabase",
    image: {
      src: "/images/work/pos.webp",
      alt: "The Metro POS dashboard showing 30 days of sample sales, profit, and money owed",
    },
    inside: {
      heading: "What keeps the money right",
      ordered: false,
      points: [
        "The database works out every total, tax amount and stock change. It never trusts figures from the browser.",
        "Money is stored as whole paisa, so totals don’t pick up rounding errors.",
        "Row-level security covers every table, and cashiers can’t read cost prices.",
        "Nothing can be deleted through the app. Records are voided, cancelled or archived.",
      ],
    },
    links: [
      { label: "Open the live app", href: "https://the-great-pos.vercel.app" },
      { label: "View code and screenshots", href: "https://github.com/UbaiKamran/The-Great-POS" },
    ],
  },
  {
    title: "J.A.R.V.I.S",
    description:
      "A voice assistant that runs on your own computer. Say its name and ask: it opens apps, plays music, reads the news and weather, keeps notes and reminders, and holds a conversation. This is version 2, rebuilt from my first-semester project.",
    stack: "Python, FastAPI, JavaScript, Gemini, Groq",
    image: {
      src: "/images/work/jarvis.webp",
      alt: "Illustration of a voice ring around the words: Say “Jarvis”",
    },
    inside: {
      heading: "What happens when you speak",
      ordered: true,
      points: [
        "The browser listens for its name and takes the request in the same breath: “Jarvis, open YouTube.”",
        "Common requests, such as a song, a sum or the weather, run straight away without AI.",
        "Anything else goes to a language model, which can use the same skills to get it done.",
        "If one AI service fails or hits its limit, the next takes over, and is told what has already been done.",
      ],
    },
    links: [{ label: "View on GitHub", href: "https://github.com/UbaiKamran/J.A.R.V.I.S" }],
  },
];

export interface SmallProject {
  title: string;
  description: string;
  link: { label: string; href: string };
}

export const MORE: SmallProject[] = [
  {
    title: "EyeScan AI",
    description:
      "A convolutional network pipeline for eye conditions, from image upload to prediction, built during my internship at NCAI. The public repo holds the pipeline, not trained weights.",
    link: { label: "View code", href: "https://github.com/UbaiKamran/Eye-Scan-Ai" },
  },
  {
    title: "AI Web Scraper",
    description:
      "Give it a page and say what you want in plain English. Selenium loads it, BeautifulSoup strips it down, and a language model pulls out the fields.",
    link: { label: "View code", href: "https://github.com/UbaiKamran/Web-Scraper" },
  },
  {
    title: "Mobile Price Predictor",
    description: "Estimates a phone’s price from its specifications, using ridge regression on a Kaggle dataset.",
    link: { label: "Try the live demo", href: "https://mobile-price-predictor-4fucwpygpvk2psqvr3nztw.streamlit.app/" },
  },
  {
    title: "WhatsApp support bot",
    description: "Customer support for restaurants and hotels, built on the Meta Cloud API, FastAPI and Groq.",
    link: { label: "Ask me about it", href: "#contact" },
  },
];
