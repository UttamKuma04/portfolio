// ============================================================
// SpotIllustration — naive flat spot art, one per section.
//
// Rules these all follow, which is what keeps them reading as a
// set rather than as clipart:
//
//  * SHAPE FIRST. Blocks, circles and straight-sided slabs. No
//    outlines-everywhere, no detail, no line art — cut paper.
//  * 2-3 INKS, FLAT. Every fill is one of the three inks or a
//    halftone of one. No gradients, no tints by alpha.
//  * DELIBERATE OVERLAP. Shapes are positioned to cross, and each
//    carries mix-blend-mode, so a pink block over a blue block
//    prints plum exactly where they meet. The overlaps are the
//    point; an illustration whose shapes merely sit side by side
//    wastes the whole ink system.
//  * The <svg> is an isolated group, so shapes overprint EACH
//    OTHER but can never darken type sitting nearby.
//
// Always aria-hidden and always in a fixed-ratio box, so these
// cost nothing against CLS and are never announced.
// ============================================================
import type { JSX } from "react";

export type SpotName =
  | "server"
  | "pipeline"
  | "cloud"
  | "terminal"
  | "stack"
  | "stamp"
  | "star"
  | "page"
  | "envelope"
  | "signal";

const I1 = "var(--ink-1-p)";
const I2 = "var(--ink-2-p)";
const I3 = "var(--ink-3-p)";

/** Every painted shape overprints whatever ink is already down.
    `mixBlendMode` is typed as a union of literal keywords, so the
    custom property has to go through `unknown` — the value is only
    ever resolved by CSS, which is exactly where --overprint flips
    from multiply (cream stock) to screen (black stock). */
const op = { mixBlendMode: "var(--overprint)" } as unknown as React.CSSProperties;

const SPOTS: Record<SpotName, () => JSX.Element> = {
  // A server: three slabs in a stack, each a different ink, each
  // rotated a little so the stack leans. Dots are the drive lights.
  server: () => (
    <>
      <rect x="18" y="74" width="84" height="26" rx="4" fill={I2} style={op} transform="rotate(-1.4 60 87)" />
      <rect x="22" y="48" width="84" height="26" rx="4" fill={I1} style={op} transform="rotate(1.2 64 61)" />
      <rect x="16" y="22" width="84" height="26" rx="4" fill={I3} style={op} transform="rotate(-0.8 58 35)" />
      <circle cx="30" cy="35" r="3.4" fill={I2} style={op} />
      <circle cx="42" cy="35" r="3.4" fill={I2} style={op} />
      <circle cx="36" cy="61" r="3.4" fill={I3} style={op} />
      <circle cx="44" cy="87" r="3.4" fill={I3} style={op} />
    </>
  ),

  // A pipeline: two fat pipes crossing, with payload dots in transit.
  pipeline: () => (
    <>
      <rect x="4" y="40" width="112" height="16" rx="8" fill={I2} style={op} transform="rotate(-2 60 48)" />
      <rect x="52" y="30" width="16" height="78" rx="8" fill={I1} style={op} transform="rotate(1.6 60 69)" />
      <rect x="30" y="72" width="80" height="16" rx="8" fill={I3} style={op} transform="rotate(2.4 70 80)" />
      <circle cx="22" cy="47" r="5" fill={I1} style={op} />
      <circle cx="94" cy="81" r="5" fill={I2} style={op} />
      <circle cx="60" cy="18" r="7" fill={I3} style={op} />
    </>
  ),

  // A cloud: three overlapping lumps plus a slab base, raining dots.
  cloud: () => (
    <>
      <circle cx="44" cy="46" r="24" fill={I2} style={op} />
      <circle cx="74" cy="52" r="20" fill={I1} style={op} />
      <circle cx="58" cy="36" r="18" fill={I3} style={op} />
      <rect x="22" y="56" width="74" height="18" rx="9" fill={I2} style={op} />
      <circle cx="38" cy="90" r="4.5" fill={I1} style={op} />
      <circle cx="58" cy="98" r="4.5" fill={I3} style={op} />
      <circle cx="78" cy="88" r="4.5" fill={I1} style={op} />
    </>
  ),

  // A terminal: window slab, title bar in a second ink, a naive
  // prompt chevron and a cursor block.
  terminal: () => (
    <>
      <rect x="12" y="24" width="96" height="72" rx="6" fill={I3} style={op} transform="rotate(-1.2 60 60)" />
      <rect x="12" y="24" width="96" height="16" rx="6" fill={I2} style={op} transform="rotate(-1.2 60 32)" />
      <circle cx="24" cy="32" r="3.4" fill={I1} style={op} />
      <circle cx="35" cy="32" r="3.4" fill={I1} style={op} />
      <path d="M30 56 L42 66 L30 76" fill="none" stroke={I2} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" style={op} />
      <rect x="52" y="60" width="26" height="11" fill={I1} style={op} />
    </>
  ),

  // A stack of slabs, fanned — books, or layers of a stack.
  stack: () => (
    <>
      <rect x="20" y="78" width="82" height="20" rx="3" fill={I2} style={op} transform="rotate(2.6 61 88)" />
      <rect x="16" y="56" width="88" height="20" rx="3" fill={I3} style={op} transform="rotate(-1.8 60 66)" />
      <rect x="24" y="34" width="76" height="20" rx="3" fill={I1} style={op} transform="rotate(3.2 62 44)" />
      <rect x="18" y="14" width="84" height="18" rx="3" fill={I2} style={op} transform="rotate(-2.4 60 23)" />
    </>
  ),

  // A stamped seal: disc, a ribbon tail, and a blunt tick.
  stamp: () => (
    <>
      <circle cx="58" cy="48" r="34" fill={I3} style={op} />
      <circle cx="64" cy="54" r="26" fill={I1} style={op} />
      <path d="M40 84 L34 112 L58 100 L82 112 L76 84 Z" fill={I2} style={op} />
      <path d="M48 52 L58 62 L76 42" fill="none" stroke={I2} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" style={op} />
    </>
  ),

  // A naive five-point star with a burst of dots behind it.
  star: () => (
    <>
      <circle cx="60" cy="56" r="34" fill={I3} style={op} />
      <path d="M60 16 L72 46 L104 48 L78 68 L88 100 L60 81 L32 100 L42 68 L16 48 L48 46 Z" fill={I1} style={op} />
      <circle cx="20" cy="22" r="5" fill={I2} style={op} />
      <circle cx="102" cy="26" r="5" fill={I2} style={op} />
      <circle cx="96" cy="104" r="5" fill={I2} style={op} />
    </>
  ),

  // A sheet of paper with a turned corner and screened text rules.
  page: () => (
    <>
      <rect x="26" y="14" width="70" height="92" rx="4" fill={I3} style={op} transform="rotate(-2 61 60)" />
      <path d="M76 14 L96 34 L76 34 Z" fill={I2} style={op} />
      <rect x="36" y="48" width="48" height="7" rx="3.5" fill={I2} style={op} />
      <rect x="36" y="64" width="40" height="7" rx="3.5" fill={I1} style={op} />
      <rect x="36" y="80" width="44" height="7" rx="3.5" fill={I2} style={op} />
      <circle cx="26" cy="100" r="8" fill={I1} style={op} />
    </>
  ),

  // An envelope: slab plus a flap cut across it in a second ink.
  envelope: () => (
    <>
      <rect x="14" y="32" width="92" height="60" rx="5" fill={I3} style={op} transform="rotate(-1.4 60 62)" />
      <path d="M14 34 L60 70 L106 34 L106 46 L60 82 L14 46 Z" fill={I2} style={op} />
      <circle cx="96" cy="30" r="13" fill={I1} style={op} />
    </>
  ),

  // Bars, rising. The flat way to draw "it got faster".
  signal: () => (
    <>
      <rect x="18" y="68" width="20" height="34" rx="3" fill={I2} style={op} transform="rotate(-1.6 28 85)" />
      <rect x="44" y="48" width="20" height="54" rx="3" fill={I1} style={op} transform="rotate(1.2 54 75)" />
      <rect x="70" y="26" width="20" height="76" rx="3" fill={I3} style={op} transform="rotate(-1 80 64)" />
      <circle cx="28" cy="56" r="6" fill={I1} style={op} />
      <circle cx="54" cy="34" r="6" fill={I3} style={op} />
      <circle cx="80" cy="14" r="6" fill={I1} style={op} />
    </>
  ),
};

interface SpotIllustrationProps {
  name: SpotName;
  /** Sizing classes. The box is square and reserved, so CLS is 0. */
  className?: string;
}

export default function SpotIllustration({
  name,
  className = "h-24 w-24",
}: SpotIllustrationProps) {
  const Draw = SPOTS[name];
  if (!Draw) return null;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      role="presentation"
      viewBox="0 0 120 120"
      /* The box is declared up front and the ratio is fixed, so the
         illustration never reflows its neighbours while painting. */
      className={`shrink-0 ${className}`}
      style={{ aspectRatio: "1 / 1", isolation: "isolate", opacity: "var(--coverage)" }}
    >
      <Draw />
    </svg>
  );
}
