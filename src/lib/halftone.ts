// ============================================================
// halftone.ts — the screen's vocabulary.
//
// Types and geometry live here rather than alongside the
// components so the component modules export components and
// nothing else, which is what keeps fast refresh working.
// ============================================================

/** The three drums. There is no fourth. */
export type Ink = 1 | 2 | 3;

/** Screen pitch. 4-8px is the band that still resolves as dots
    rather than as mush under 400px; `coarse` is for big washes. */
export type Pitch = "fine" | "base" | "coarse";

/** pitch -> [tile size in px, dot radius in px] */
export const GEOMETRY: Record<Pitch, [number, number]> = {
  fine: [4, 0.95],
  base: [6, 1.45],
  coarse: [10, 2.1],
};

/** The ink's printed value, as a CSS custom property reference.
    Inline SVG inherits document custom properties, so a pattern
    painted with these re-inks itself in dark mode for free. */
export const INK_VAR: Record<Ink, string> = {
  1: "var(--ink-1-p)",
  2: "var(--ink-2-p)",
  3: "var(--ink-3-p)",
};

/** Pattern id for an ink/pitch pair, for use as fill="url(#...)". */
export function htId(ink: Ink, pitch: Pitch = "base"): string {
  const suffix = pitch === "base" ? "" : pitch === "fine" ? "-f" : "-c";
  return `ht${ink}${suffix}`;
}

/** The matching CSS variable name for the same ink/pitch pair. */
export function htVar(ink: Ink, pitch: Pitch = "base"): string {
  return pitch === "base" ? `var(--ht-${ink})` : `var(--ht-${ink}-${pitch})`;
}

