// ============================================================
// Halftone — tints come from dots, never from alpha.
//
// A Risograph has no 50% pink; it has pink dots with paper showing
// between them. So every lighter value on this page is a dot
// screen of a full-strength ink. This module is the two halves:
//
//   <HalftoneDefs />  mounted once; registers the SVG <pattern>s
//                     that inline illustrations fill with.
//   <Halftone />      a positioned CSS-background plate, for
//                     section washes and shading.
//
// Pattern dots are painted with `fill="var(--ink-1-p)"`. Inline SVG
// inherits document custom properties, so one set of defs re-inks
// itself in dark mode with no second definition.
//
// ── DO NOT PUT TEXT ON A SCREEN ──
// A glyph pixel landing on a dot is judged against the DOT, not
// the averaged tint. Measured worst cases: body copy over an ink-2
// dot is 2.43:1 on cream, and over an ink-3 dot 1.69:1 on black.
// Both fail AA badly. Screens are for washes, shading, rules, spot
// illustrations and label-free hover plates.
// ============================================================
import { GEOMETRY, INK_VAR, htId } from "../../lib/halftone";
import { htClass } from "../../lib/inkClass";
import type { Ink, Pitch } from "../../lib/halftone";

/**
 * Registers every ink/pitch pattern once. Mount in the app shell.
 * Two dots per tile on the diagonal is what gives the 45deg screen
 * angle a real halftone has.
 */
export function HalftoneDefs() {
  const inks: Ink[] = [1, 2, 3];
  const pitches: Pitch[] = ["fine", "base", "coarse"];

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      /* Taken out of flow entirely so it can never contribute
         layout, and so it costs nothing against CLS. */
      style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
    >
      <defs>
        {inks.flatMap((ink) =>
          pitches.map((pitch) => {
            const [tile, r] = GEOMETRY[pitch];
            return (
              <pattern
                key={htId(ink, pitch)}
                id={htId(ink, pitch)}
                width={tile}
                height={tile}
                patternUnits="userSpaceOnUse"
              >
                <circle cx={tile / 4} cy={tile / 4} r={r} fill={INK_VAR[ink]} />
                <circle
                  cx={(tile * 3) / 4}
                  cy={(tile * 3) / 4}
                  r={r}
                  fill={INK_VAR[ink]}
                />
              </pattern>
            );
          })
        )}
      </defs>
    </svg>
  );
}

interface HalftoneProps {
  ink: Ink;
  pitch?: Pitch;
  /** Extra positioning/sizing classes. Absolute by default. */
  className?: string;
  /** Hand-cut silhouette for the screened area. */
  radius?: string;
  /** Overprint into the ink already on the page. On by default. */
  overprint?: boolean;
  style?: React.CSSProperties;
}

/**
 * A screened plate. Decorative only — absolutely positioned, inert,
 * and hidden from assistive tech. Size and place it with classes.
 */
export default function Halftone({
  ink,
  pitch = "base",
  className = "",
  radius,
  overprint = true,
  style,
}: HalftoneProps) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute ${htClass(ink, pitch)} ${
        overprint ? "overprint" : ""
      } ${className}`}
      style={{ borderRadius: radius, opacity: "var(--coverage)", ...style }}
    />
  );
}
