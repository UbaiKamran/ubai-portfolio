export interface FeaturedProject {
  /** Used in the page's links, such as #work-dr-leaf. */
  slug: string;
  /** Name in the project index beside the pictures. */
  short: string;
  /** Section background while this project is on screen. */
  tint: string;
  title: string;
  description: string;
  stack: string;
  image: { src: string; alt: string };
  inside: { heading: string; ordered: boolean; points: string[] };
  links: { label: string; href: string }[];
}

export const FEATURED: FeaturedProject[] = [
  {
    slug: "uet-rag",
    short: "UET RAG",
    tint: "#e6ebf3",
    title: "UET RAG Assistant",
    description:
      "Ask about UET Lahore’s 251-page undergraduate prospectus in English, Urdu or Roman Urdu and get an answer with its page number. If the prospectus doesn’t cover it, the bot is told to say so. It took more than 50 questions in its first 24 hours.",
    stack: "Python, ChromaDB, Sentence-Transformers, Groq, Streamlit",
    image: {
      src: "/images/work/uet-guidance.webp",
      alt: "The chatbot’s opening screen: “Ask the UET prospectus anything”, above a ruler that marks the prospectus’s 251 pages by section",
    },
    inside: {
      heading: "How a question becomes an answer",
      ordered: true,
      points: [
        "The prospectus is split by campus and section, so each passage stays on one topic.",
        "Your question is searched two ways, by meaning and by exact words, and the two lists are merged.",
        "A second model re-ranks the results, and only the best go to the language model.",
        "The answer cites its pages, and you can open the exact passages behind it.",
        "On 20 test questions kept aside, this search found the right passage for 19. The version before it found 11.",
      ],
    },
    links: [
      { label: "Try the live demo", href: "https://uet-rag-assistant.streamlit.app/" },
      { label: "View code", href: "https://github.com/UbaiKamran/UET-RAG-Assistant" },
    ],
  },
  {
    slug: "lead-chatbot",
    short: "Lead chatbot",
    tint: "#d6eae0",
    title: "Lead Capture Chatbot",
    description:
      "A website chatbot that answers customers from the business’s own documents and shows the source. When someone wants a visit, it takes their details, scores the lead and drafts a follow-up for the owner. The dental clinic in the demo is invented.",
    stack: "Python, FastAPI, ChromaDB, Groq, JavaScript",
    image: {
      src: "/images/work/lead-chatbot.webp",
      alt: "The demo dental clinic’s home page, with a box for asking about a treatment, price or opening time",
    },
    inside: {
      heading: "What keeps it honest",
      ordered: false,
      points: [
        "A reply is held back if it has no source, or quotes a price that isn’t in the documents.",
        "Code runs the lead questions, not the AI. Nothing is saved until the visitor agrees.",
        "The phone number and email given for a booking never go to the AI provider.",
        "The AI can’t see saved leads, so no chat message can trick it into revealing them.",
      ],
    },
    links: [
      { label: "Try the live demo", href: "https://lead-chatbot-six.vercel.app" },
      { label: "View code", href: "https://github.com/UbaiKamran/lead-chatbot" },
    ],
  },
  {
    slug: "dr-leaf",
    short: "Dr. Leaf",
    tint: "#e9e1e9",
    title: "Dr. Leaf",
    description:
      "Upload a photo of a tomato or potato leaf and it tells you whether the leaf is healthy or which disease it most likely has. It got 98.5% of 3,633 unseen test photos right, using classical machine learning instead of a neural network.",
    stack: "Python, scikit-learn, OpenCV, FastAPI",
    image: {
      src: "/images/work/dr-leaf.webp",
      alt: "Dr. Leaf’s result for a spotted potato leaf: diseased, most likely early blight",
    },
    inside: {
      heading: "How it reads a leaf",
      ordered: true,
      points: [
        "It measures 1,198 colour and texture values in the photo.",
        "A support vector machine, trained on 14,530 leaves, compares them with 11 diseases and healthy leaves. It beat Random Forest and KNN.",
        "You see the likeliest diseases with a confidence for each, what to look for and what to do.",
        "It works on single leaves against a plain background. Photos taken in the field are still too hard, and it nearly always answers “Not sure”.",
      ],
    },
    links: [
      { label: "Try the live demo", href: "https://plant-disease-detection-hazel.vercel.app" },
      { label: "View code", href: "https://github.com/UbaiKamran/Plant-Disease-Detection" },
    ],
  },
  {
    slug: "queueless",
    short: "QueueLess",
    tint: "#dfe4fb",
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
    slug: "metro-pos",
    short: "Metro POS",
    tint: "#f5ecdc",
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
    slug: "jarvis",
    short: "Jarvis",
    tint: "#d8deec",
    title: "J.A.R.V.I.S",
    description:
      "A voice assistant for the web and your own computer. Say its name and ask: it plays music, reads the news and weather, and keeps notes and reminders. Installed on Windows, it opens your apps too. This is version 2, rebuilt from my first-semester project.",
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
    links: [
      { label: "Try it online", href: "https://myjarviss.vercel.app" },
      { label: "View code", href: "https://github.com/UbaiKamran/J.A.R.V.I.S" },
    ],
  },
];

export interface SmallProject {
  slug: string;
  title: string;
  description: string;
  link: { label: string; href: string };
}

export const MORE: SmallProject[] = [
  {
    slug: "business-chatbot",
    title: "AI Business Chatbot",
    description:
      "One server that runs website chatbots for several businesses, each with its own documents, colours and leads. It replies in the customer’s language and lists the questions it couldn’t answer.",
    link: { label: "View code", href: "https://github.com/UbaiKamran/Business-Chatbot" },
  },
  {
    slug: "eyescan",
    title: "EyeScan AI",
    description:
      "A convolutional network pipeline for eye conditions, from image upload to prediction, built during my internship at NCAI. The public repo holds the pipeline, not trained weights.",
    link: { label: "View code", href: "https://github.com/UbaiKamran/Eye-Scan-Ai" },
  },
  {
    slug: "web-scraper",
    title: "Web Scraper 2.0",
    description:
      "Paste a web address and get a clean table to save as CSV, Excel or JSON. It finds products, posts and listings by itself, or you can connect an AI model and ask in plain English.",
    link: { label: "Try the live demo", href: "https://web-scraper2.vercel.app" },
  },
  {
    slug: "price-predictor",
    title: "Mobile Price Predictor",
    description: "Estimates a phone’s price from its specifications, using ridge regression on a Kaggle dataset.",
    link: { label: "Try the live demo", href: "https://mobile-price-predictor-4fucwpygpvk2psqvr3nztw.streamlit.app/" },
  },
  {
    slug: "whatsapp-bot",
    title: "WhatsApp support bot",
    description: "Customer support for restaurants and hotels, built on the Meta Cloud API, FastAPI and Groq.",
    link: { label: "Ask me about it", href: "#contact" },
  },
];
