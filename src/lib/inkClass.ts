// ============================================================
// inkClass.ts — the literal class tables.
//
// Every table in this file exists for one reason. Tailwind
// tree-shakes `@layer components` by scanning SOURCE TEXT for
// class names, so a class assembled at runtime —
// `ht-${ink}-${pitch}`, `chip-${n}`, `reg-${slot}` — is invisible
// to it and the rule is dropped from the production build.
//
// That failure is silent and nasty: the element still renders, it
// just has no screen on it, or sits in perfect register. It cost
// nine halftone screens, five misregistration slots and a chip
// variant before it was caught by grepping the built CSS.
//
// So: keep every one of these strings written out in full. If you
// add an ink, a pitch or a chip variant, add its literal here too.
// ============================================================
import type { Ink, Pitch } from "./halftone";
import { hashSeed } from "./press";
import type { RegSlot } from "./press";
import { REG_SLOTS } from "./press";

/** Halftone screen utilities (index.css §2). */
const HT_CLASS: Record<Ink, Record<Pitch, string>> = {
  1: { fine: "ht-1-fine", base: "ht-1", coarse: "ht-1-coarse" },
  2: { fine: "ht-2-fine", base: "ht-2", coarse: "ht-2-coarse" },
  3: { fine: "ht-3-fine", base: "ht-3", coarse: "ht-3-coarse" },
};

export function htClass(ink: Ink, pitch: Pitch = "base"): string {
  return HT_CLASS[ink][pitch];
}

/** Stamped-chip ink variants (index.css §5). */
export const CHIP_CLASS: Record<Ink, string> = {
  1: "chip-1",
  2: "chip-2",
  3: "chip-3",
};

/** Misregistration slots (index.css §3, offsets in ink.css). */
const REG_CLASS: Record<RegSlot, string> = {
  a: "reg-a",
  b: "reg-b",
  c: "reg-c",
  d: "reg-d",
  e: "reg-e",
};

/** Seed -> the misregistration class to put on the element. */
export function regClass(seed: string): string {
  const slot = REG_SLOTS[hashSeed(`${seed}-reg`) % REG_SLOTS.length];
  return REG_CLASS[slot];
}
