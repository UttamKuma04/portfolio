// ============================================================
// press.ts — the deterministic randomness behind the imperfection.
//
// Everything irregular on this page (a blob's wobble, a shape's
// rotation, which direction a plate slips out of register) is
// derived from a string seed rather than Math.random. Two reasons:
//
//  1. A card must repaint identically. Re-rolling on every render
//     makes shapes crawl during scroll and trips React's
//     hydration/StrictMode double-invoke.
//  2. Variation has to be *designed*, not just present. Seeding
//     from the content's own title means no two cards drift the
//     same way, and the same card always drifts the same way.
// ============================================================

/** FNV-1a. A stable, well-spread 32-bit hash of a seed string. */
export function hashSeed(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h) % 100000;
}

/** Linear congruential PRNG — small, fast, and reproducible. */
export function rng(seed: number): () => number {
  let s = (seed || 1) >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Rotation in the -1.5deg..1.5deg band the brief calls for, and
 * never exactly 0 — a shape sitting perfectly square reads as a
 * mistake once its neighbours are all slightly off.
 */
export function tilt(seed: string, range = 1.5): number {
  const r = rng(hashSeed(seed))();
  const v = (r * 2 - 1) * range;
  return Math.abs(v) < 0.3 ? v + (v < 0 ? -0.4 : 0.4) : Number(v.toFixed(2));
}

/** The five misregistration slots declared in ink.css. */
export const REG_SLOTS = ["a", "b", "c", "d", "e"] as const;
export type RegSlot = (typeof REG_SLOTS)[number];

/**
 * A closed, lopsided blob: a painted shape, not a polygon.
 *
 * The radius is driven by three low-frequency harmonics rather than
 * one random value per point. That distinction is the whole thing.
 * Independent random radii jump by ~25% between neighbours, which
 * kinks the outline into flat segments and corners, so the shape
 * reads as a lumpy polygon. Harmonics vary the radius CONTINUOUSLY,
 * so the edge stays smooth while still being lopsided and off-centre,
 * which is what a cut paper or brushed shape actually looks like.
 *
 * Sampled densely (72 points) and smoothed through the midpoints, so
 * the curve has no visible facets at any size.
 *
 * NOTE: the path is generated in a square space. Render it with
 * preserveAspectRatio="xMidYMid meet" and never "none", or a
 * non-square box squashes the wobble into an ellipse.
 */
export function blobPath(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  rand: () => number,
  steps = 72
): string {
  // Amplitudes stay small; the sum peaks around +/-15% of the radius.
  const a1 = 0.05 + rand() * 0.055;
  const a2 = 0.035 + rand() * 0.045;
  const a3 = 0.02 + rand() * 0.03;
  const p1 = rand() * Math.PI * 2;
  const p2 = rand() * Math.PI * 2;
  const p3 = rand() * Math.PI * 2;

  const pts: Array<[number, number]> = [];
  for (let i = 0; i < steps; i += 1) {
    const t = (i / steps) * Math.PI * 2;
    const r =
      1 +
      a1 * Math.sin(t + p1) +
      a2 * Math.sin(2 * t + p2) +
      a3 * Math.sin(3 * t + p3);
    pts.push([cx + Math.cos(t) * rx * r, cy + Math.sin(t) * ry * r]);
  }

  // Quadratic through the midpoints: a closed curve with C1 continuity
  // at every joint, so there are no corners anywhere on the silhouette.
  let d = `M ${((pts[0][0] + pts[steps - 1][0]) / 2).toFixed(2)} ${(
    (pts[0][1] + pts[steps - 1][1]) / 2
  ).toFixed(2)}`;
  for (let i = 0; i < steps; i += 1) {
    const c = pts[i];
    const n = pts[(i + 1) % steps];
    const mx = (c[0] + n[0]) / 2;
    const my = (c[1] + n[1]) / 2;
    d += ` Q ${c[0].toFixed(2)} ${c[1].toFixed(2)} ${mx.toFixed(2)} ${my.toFixed(2)}`;
  }
  return `${d} Z`;
}
