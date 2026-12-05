/** @type {import('tailwindcss').Config} */

// ============================================================
// Tailwind is a naming layer over src/styles/theme.css. There is
// not one hex literal in this file by design — re-theming is a
// one-file edit.
//
// The type scale, spacing scale and radii are REPLACED rather
// than extended. That is deliberate: Tailwind's defaults offer
// ~30 font sizes and a radius up to 24px, and this design permits
// eight sizes and a 6px ceiling. Leaving the defaults in place
// would make `text-3xl` or `rounded-2xl` silently available and
// the strict scale would last about a week.
//
// NOTE ON ALPHA: colours are `var()` references, so Tailwind
// cannot split an alpha channel out of them — `text-muted/70`
// emits nothing. Use the hairline tokens for translucent ink.
// ============================================================
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: "var(--surface)",
          raised: "var(--surface-raised)",
          inset: "var(--surface-inset)",
        },
        ink: {
          DEFAULT: "var(--text)",
          strong: "var(--text-strong)",
          secondary: "var(--text-secondary)",
          muted: "var(--text-muted)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          strong: "var(--accent-strong)",
          quiet: "var(--accent-quiet)",
        },
        status: {
          ok: "var(--status-ok)",
          warn: "var(--status-warn)",
          down: "var(--status-down)",
        },
        hairline: {
          DEFAULT: "var(--hairline)",
          strong: "var(--hairline-strong)",
          faint: "var(--hairline-faint)",
        },
      },
      borderColor: {
        DEFAULT: "var(--hairline)",
      },
    },

    // ── replaced, not extended ──
    fontFamily: {
      sans: "var(--font-sans)",
      mono: "var(--font-mono)",
    },

    fontSize: {
      12: ["var(--fs-12)", { lineHeight: "var(--lh-snug)" }],
      13: ["var(--fs-13)", { lineHeight: "var(--lh-snug)" }],
      14: ["var(--fs-14)", { lineHeight: "var(--lh-body)" }],
      16: ["var(--fs-16)", { lineHeight: "var(--lh-body)" }],
      20: ["var(--fs-20)", { lineHeight: "var(--lh-tight)" }],
      24: ["var(--fs-24)", { lineHeight: "var(--lh-tight)" }],
      32: ["var(--fs-32)", { lineHeight: "var(--lh-tight)" }],
      44: ["var(--fs-44)", { lineHeight: "var(--lh-tight)" }],
    },

    fontWeight: {
      normal: "var(--weight-normal)",
      medium: "var(--weight-medium)",
      semi: "var(--weight-semi)",
    },

    // Nothing heavier than 600 exists, so there is no `bold`.
    letterSpacing: {
      tight: "var(--tracking-tight)",
      normal: "0",
      label: "var(--tracking-label)",
    },

    lineHeight: {
      tight: "var(--lh-tight)",
      snug: "var(--lh-snug)",
      body: "var(--lh-body)",
    },

    borderRadius: {
      none: "0",
      2: "var(--r-2)",
      4: "var(--r-4)",
      6: "var(--r-6)",
      full: "9999px", // status dots only
    },

    // No elevation anywhere. Separation is hairlines and space.
    boxShadow: {
      none: "none",
    },

    spacing: {
      0: "0",
      px: "1px",
      1: "var(--sp-1)",
      2: "var(--sp-2)",
      3: "var(--sp-3)",
      4: "var(--sp-4)",
      6: "var(--sp-6)",
      8: "var(--sp-8)",
      12: "var(--sp-12)",
      16: "var(--sp-16)",
      20: "var(--sp-20)",
      30: "var(--sp-30)",
      sidebar: "var(--sidebar-w)",
      topbar: "var(--topbar-h)",
    },

    maxWidth: {
      measure: "var(--measure)",
      "measure-wide": "var(--measure-wide)",
      content: "56rem", // 896px — the single content column
      full: "100%",
      none: "none",
    },

    transitionDuration: {
      DEFAULT: "var(--t-hover)",
      hover: "var(--t-hover)",
    },
    transitionTimingFunction: {
      DEFAULT: "var(--ease)",
    },
  },
  plugins: [],
};
