import type { Config } from "tailwindcss";

/* The palette is sampled from the hero portrait, used roughly 60/30/10:
   paper and mist for most surfaces, ink and wall for the supporting ones,
   hoodie red for the contact section, main buttons and link underlines. */
const config: Config = {
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      screens: {
        nav: "1100px",
        wide: { raw: "(min-width: 640px) and (orientation: landscape)" },
      },
      colors: {
        wall: "#bbc6d8",
        mist: "#e6ebf3",
        paper: "#f7f9fc",
        ink: "#151a2d",
        slate: "#465069",
        hoodie: "#c70f1f",
      },
      fontFamily: {
        sans: ["var(--font-archivo)", "system-ui", "sans-serif"],
      },
      transitionTimingFunction: {
        lens: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
