/** @type {import('tailwindcss').Config} */

// ============================================================
// Tailwind is a thin naming layer over src/styles/ink.css.
// Every colour here resolves to an ink token — there are no hex
// literals in this file on purpose, so re-inking the site is a
// one-file change.
//
// NOTE ON ALPHA: these colours are `var()` references, so Tailwind
// cannot split an alpha channel out of them and `text-ink2/70`
// emits nothing. That is deliberate and matches the press: a
// lighter value of an ink is a HALFTONE of that ink (see the
// `bg-ht-*` utilities in index.css), never the ink faded out.
// ============================================================
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        // Storybook display face for the name, headings and the
        // oversized painted numerals.
        display: ['"Baloo 2"', '"Trebuchet MS"', "system-ui", "sans-serif"],
        // Friendly, readable body sans with rounded terminals.
        sans: ["Nunito", "system-ui", "-apple-system", "sans-serif"],
        // `font-mono` is aliased to the body face: nothing on this
        // page is code, and a monospace run would break the printed
        // picture-book voice.
        mono: ["Nunito", "system-ui", "sans-serif"],
      },
      colors: {
        // ── the press ──
        stock: "var(--stock)",
        ink1: "var(--ink-1-p)",
        ink2: "var(--ink-2-p)",
        ink3: "var(--ink-3-p)",
        // ── overprints ──
        op12: "var(--op-12)",
        op23: "var(--op-23)",
        op13: "var(--op-13)",
        op123: "var(--op-123)",
        // ── type roles ──
        strong: "var(--text-strong)",
        body: "var(--text-body)",
        soft: "var(--text-soft)",
        label: "var(--text-label)",
        accent: "var(--text-accent)",
        // ── edges ──
        rule: "var(--rule)",
        "rule-soft": "var(--rule-soft)",
      },
      borderRadius: {
        // Hand-cut shapes. Nothing is a rounded rect; each corner
        // is a different radius on each axis, so the silhouette
        // reads as scissors-and-paper rather than border-radius.
        "cut-a": "14px 28px 18px 24px / 22px 16px 26px 18px",
        "cut-b": "26px 16px 30px 14px / 16px 28px 18px 24px",
        "cut-c": "18px 24px 14px 30px / 28px 18px 22px 16px",
        "cut-d": "30px 14px 22px 20px / 18px 26px 16px 28px",
        "cut-chip": "9px 14px 8px 13px / 13px 8px 14px 9px",
        // Percentage radii scale PER AXIS, so these only read as
        // hand-cut shapes on a roughly square box. On a 4:1 box they
        // flatten into a stretched lozenge. Keep wash boxes square-ish.
        blob: "62% 38% 55% 45% / 45% 58% 42% 55%",
        "blob-b": "38% 62% 44% 56% / 56% 42% 58% 44%",
        "blob-c": "55% 45% 63% 37% / 40% 60% 40% 60%",
      },
      maxWidth: {
        // Body copy ceiling from the brief.
        copy: "68ch",
      },
      lineHeight: {
        copy: "1.65",
      },
      letterSpacing: {
        // Small printed labels.
        label: "0.18em",
      },
      keyframes: {
        // One pass through the drum: the ink lands, slightly out of
        // register, and settles. No easing curve theatre.
        "ink-pass": {
          from: { opacity: "0", transform: "translate3d(-3px, 4px, 0)" },
          to: { opacity: "1", transform: "translate3d(0, 0, 0)" },
        },
      },
      animation: {
        "ink-pass": "ink-pass 260ms steps(4, end) both",
      },
    },
  },
  plugins: [],
};
