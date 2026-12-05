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
 * A closed, lopsided blob. Pigment pools in rounded irregular
 * shapes; a rect with wobbly edges still reads as a rect, so the
 * path is a Catmull-Rom-ish curve through jittered polar points.
 */
export function blobPath(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  rand: () => number,
  steps = 9
): string {
  const pts: Array<[number, number]> = [];
  for (let i = 0; i < steps; i += 1) {
    const a = (i / steps) * Math.PI * 2;
    const wob = 0.68 + rand() * 0.56;
    pts.push([cx + Math.cos(a) * rx * wob, cy + Math.sin(a) * ry * wob]);
  }
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < steps; i += 1) {
    const p1 = pts[i];
    const p2 = pts[(i + 1) % steps];
    const mx = (p1[0] + p2[0]) / 2;
    const my = (p1[1] + p2[1]) / 2;
    d += ` Q ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  return `${d} Z`;
}
