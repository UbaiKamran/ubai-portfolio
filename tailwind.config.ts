import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#edf5ff",
        ink: {
          DEFAULT: "#0a0f18",
          muted: "#475569",
          faint: "#8a99ad",
        },
        gridline: "rgba(165, 195, 225, 0.35)",
        gridlineDark: "rgba(120, 160, 200, 0.45)",
        tech: {
          blue: "#2540e8",
          cyan: "#0284c7",
        }
      },
      fontFamily: {
        sans: ["var(--font-albert)", "'Albert Sans'", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "'Fragment Mono'", "ui-monospace", "monospace"],
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      animation: {
        "spin-slow": "spin 45s linear infinite",
      }
    },
  },
  plugins: [],
};
export default config;
