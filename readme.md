# Ubai Mughal — Portfolio

A full-screen, interactive personal portfolio built to showcase work in Generative AI, Machine Learning, and Deep Learning — with a focus on Large Language Model applications and Retrieval-Augmented Generation systems.

Live site: https://your-deployment-url.vercel.app

---

## Overview

The site is a single-page application composed of six sections, each rendered as an independent component and assembled in `app/page.tsx`. The design language is editorial and technical: a pale-blue paper background, near-black ink typography, a single accent color used sparingly, and a monospace type system reserved for labels and metadata.

The centerpiece is an interactive hero section that reveals a "liquid-glass anatomical" portrait layer through a soft circular mask that follows the cursor on desktop and touch drag on mobile.

---

## Tech Stack

| Layer     | Technology                                                          |
| --------- | ------------------------------------------------------------------- |
| Framework | Next.js 14 (App Router)                                             |
| Language  | TypeScript                                                          |
| Styling   | Tailwind CSS + custom CSS variables                                 |
| Fonts     | Albert Sans (display and body), Fragment Mono (labels and metadata) |
| Images    | `next/image` with WebP assets                                       |
| Forms     | Web3Forms (client-side, no backend required)                        |
| Hosting   | Vercel                                                              |

No animation libraries, state management libraries, or UI component libraries are used. Interactivity is handled with native browser APIs (`requestAnimationFrame`, `IntersectionObserver`, pointer and touch events) to keep the bundle size minimal.

---

## Project Structure

```
├── app/
│   ├── globals.css          Global styles, CSS variables, resets
│   ├── layout.tsx           Root layout, metadata, font loading
│   └── page.tsx             Assembles all sections
│
├── components/
│   ├── glass-hero.tsx        Hero — interactive dual-layer reveal
│   ├── about-section.tsx     Personal introduction
│   ├── education-section.tsx Academic timeline
│   ├── skills-section.tsx    Technical skills, grouped by category
│   ├── work-section.tsx      Featured and archived projects
│   └── contact-section.tsx   Contact details and message form
│
├── public/
│   ├── cv.pdf
│   └── images/
│       ├── base-desktop.webp
│       ├── base-mobile.webp
│       ├── reveal-desktop.webp
│       └── reveal-mobile.webp
│
├── tailwind.config.ts
├── next.config.mjs
└── package.json
```

---

## Sections

**Hero** — Introduces the site with an interactive reveal effect. Starts as a high-key editorial portrait and reveals an anatomical variant through a cursor- or touch-driven mask. Runs a single automatic reveal sweep on load so the interaction is discoverable, then hands control to the visitor.

**About** — A direct, first-person statement covering focus areas and build philosophy.

**Education** — A chronological academic timeline covering Intermediate and undergraduate study.

**Skills** — Technical capabilities grouped into six categories: Generative AI and LLMs, Machine Learning and Deep Learning, Frameworks and Tools, Languages, Web and Production Systems, and Computer Science Foundations.

**Work** — Three featured projects with detailed descriptions and stack breakdowns, followed by a compact list of additional projects.

**Contact** — Direct contact information alongside a working message form powered by Web3Forms.

---

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The site runs at `http://localhost:3000`.

To test on a mobile device on the same network:

```bash
npm run dev -- -H 0.0.0.0
```

Then visit `http://<your-local-ip>:3000` from the device.

### Production Build

```bash
npm run build
npm run start
```

---

## Configuration

### Contact Form

The contact form submits directly to Web3Forms without a backend. To enable it:

1. Generate an access key at https://web3forms.com using the deployed site URL.
2. Add the key to the hidden `access_key` field in `components/contact-section.tsx`.

### Images

Hero images are provided in matched desktop (16:9) and mobile (9:16) pairs. The base and reveal image in each pair must remain pixel-aligned, since the mask relies on both layers occupying identical positions.

---

## Deployment

The project is deployed on Vercel, connected directly to this GitHub repository. Every push to the main branch triggers an automatic build and redeploy.

To deploy a fork or a new instance:

1. Push the repository to GitHub.
2. Import the repository in Vercel.
3. Vercel detects the Next.js configuration automatically — no additional setup is required.

---

## Author

**Ubai Mughal**
AI/ML Engineer — BS Artificial Intelligence, University of Engineering and Technology, Lahore

Email: ubaimughal186@gmail.com
GitHub: https://github.com/UbaiKamran
LinkedIn: https://www.linkedin.com/in/ubai-kamran

---

## License

This project is a personal portfolio and is not licensed for reuse or redistribution.
