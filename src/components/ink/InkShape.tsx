// ============================================================
// InkShape — a hand-cut gouache shape, not a card.
//
// Two modes, one primitive:
//
// ── mode="cut" (default) — a CONTAINER that holds type.
//    Three plates, in print order:
//      1. __screen  a halftone of one ink, offset one way; this is
//                   the plate that overprints the page behind it
//      2. __ground  the hand-cut stock shape, OPAQUE
//      3. __edge    a single-ink outline, offset the other way
//    Type sits above plate 2, so it is always judged against bare
//    paper. That is the whole reason __ground is opaque: it lets
//    the screen be as heavy as the design wants without ever
//    putting a dot behind a glyph.
//
//    The silhouette comes from an irregular border-radius (each
//    corner a different radius on each axis) rather than an SVG
//    path, which means no measurement, no ResizeObserver, and no
//    layout shift — the shape is exactly the content's own box.
//
// ── mode="blob" — a free DECORATIVE plate, no content.
//    A seeded organic path in a fixed viewBox, stretched to its
//    container. Distortion is welcome here; these are the shapes
//    that are meant to cross each other and overprint.
//
// Everything irregular is derived from `seed`, so a shape repaints
// identically instead of crawling on every render.
// ============================================================
import type { ElementType, ReactNode } from "react";
import { useMemo } from "react";
import { blobPath, hashSeed, rng, tilt } from "../../lib/press";
import { regClass } from "../../lib/inkClass";
import type { Ink, Pitch } from "../../lib/halftone";
import { INK_VAR, htId, htVar } from "../../lib/halftone";

const CUTS = ["cut-a", "cut-b", "cut-c", "cut-d"] as const;

const RADIUS: Record<(typeof CUTS)[number], string> = {
  "cut-a": "14px 28px 18px 24px / 22px 16px 26px 18px",
  "cut-b": "26px 16px 30px 14px / 16px 28px 18px 24px",
  "cut-c": "18px 24px 14px 30px / 28px 18px 22px 16px",
  "cut-d": "30px 14px 22px 20px / 18px 26px 16px 28px",
};

interface InkShapeProps {
  children?: ReactNode;
  /** Stable per shape — same cut, tilt and register every render. */
  seed: string;
  mode?: "cut" | "blob";
  /** Ink of the halftone screen plate (cut) or the fill (blob). */
  ink?: Ink;
  /** Ink of the outline plate. Pick a different one to get an overprint. */
  edgeInk?: Ink;
  pitch?: Pitch;
  /** Draw the outline plate. */
  edge?: boolean;
  /** Draw the halftone screen plate. */
  screen?: boolean;
  /** Re-register on hover. Off for static shapes. */
  interactive?: boolean;
  /** Flat ink instead of a screen — for small shapes with no type. */
  flat?: boolean;
  /** Faint speckled gaps, as if the drum were low on ink. */
  uneven?: boolean;
  className?: string;
  as?: ElementType;
}

export default function InkShape({
  children,
  seed,
  mode = "cut",
  ink = 3,
  edgeInk = 2,
  pitch = "base",
  edge = true,
  screen = true,
  interactive = false,
  flat = false,
  uneven = false,
  className = "",
  as: Tag = "div",
}: InkShapeProps) {
  const cut = CUTS[hashSeed(`${seed}-cut`) % CUTS.length];
  const reg = regClass(seed);
  const rotation = tilt(seed);

  // ── blob: a decorative plate, meant to cross other plates ──
  const path = useMemo(() => {
    if (mode !== "blob") return "";
    const rand = rng(hashSeed(`${seed}-blob`));
    return blobPath(100, 100, 92, 92, rand);
  }, [mode, seed]);

  if (mode === "blob") {
    return (
      <span
        aria-hidden="true"
        className={`plate ${className}`}
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        {/* `meet`, never `none`: the path is generated in a square
            200x200 space, so stretching it to a non-square box would
            squash the wobble into an ellipse. `meet` keeps the shape
            and letterboxes instead. */}
        <svg
          viewBox="0 0 200 200"
          preserveAspectRatio="xMidYMid meet"
          className="h-full w-full"
          focusable="false"
        >
          <path
            d={path}
            fill={flat ? INK_VAR[ink] : `url(#${htId(ink, pitch)})`}
          />
        </svg>
      </span>
    );
  }

  // ── cut: a container. Type rides on bare stock. ──
  return (
    <Tag
      className={`ink-shape ${reg} ${
        interactive ? "ink-shape-hover" : ""
      } ${className}`}
      style={{
        borderRadius: RADIUS[cut],
        ["--shape-tilt" as string]: `${rotation}deg`,
        ["--shape-screen" as string]: flat ? "none" : htVar(ink, pitch),
        ["--shape-edge" as string]: INK_VAR[edgeInk],
      }}
    >
      {screen && (
        <span
          aria-hidden="true"
          className={`ink-shape__screen ${uneven ? "uneven-ink" : ""}`}
          style={flat ? { backgroundColor: INK_VAR[ink] } : undefined}
        />
      )}
      <span aria-hidden="true" className="ink-shape__ground" />
      {edge && <span aria-hidden="true" className="ink-shape__edge" />}
      <div className="ink-shape__body">{children}</div>
    </Tag>
  );
}
