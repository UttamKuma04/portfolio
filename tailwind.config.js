/** @type {import('tailwindcss').Config} */

// Token names mirror the reference design: `primary` for the accent,
// `secondary` / `secondary-light` for body copy, plus `ink` and `sky`
// for the border-and-hard-shadow component language.
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        // Monospace is the body font, not an accent.
        sans: ['"Courier New"', "Courier", "monospace"],
        mono: ['"Courier New"', "Courier", "monospace"],
        hand: ['"Architects Daughter"', '"Comic Sans MS"', "cursive"],
      },
      colors: {
        // `<alpha-value>` is what makes text-ink/70 and border-ink/20 work.
        page: "hsl(var(--page-hsl) / <alpha-value>)",
        ink: "hsl(var(--ink-hsl) / <alpha-value>)",
        sky: "hsl(var(--sky-hsl) / <alpha-value>)",
        primary: {
          DEFAULT: "#1e3a8a",
          light: "#96cfff",
        },
        secondary: {
          DEFAULT: "#374151",
          light: "#4b5563",
        },
      },
      borderRadius: {
        card: "1rem",
      },
      boxShadow: {
        // Hard, zero-blur offsets — the signature of the style.
        hard: "0 4px 0 var(--shadow-color)",
        "hard-sm": "0 2px 0 var(--shadow-color)",
        "hard-none": "0 0 0 var(--shadow-color)",
      },
      borderWidth: {
        3: "3px",
      },
      keyframes: {
        "rise-in": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "rise-in": "rise-in 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};
