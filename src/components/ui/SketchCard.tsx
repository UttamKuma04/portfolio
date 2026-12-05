// ============================================================
// SketchCard — hand-drawn outline (rough.js, the Excalidraw engine)
// over a watercolour wash.
//
// The wash is the part that decides whether this reads as painted
// or as a pattern. Three things make it look natural:
//
//  1. SOFT EDGES. Real pigment feathers out; it does not stop at a
//     hard polygon edge. Each wash is filled with a radial gradient
//     that fades to fully transparent, with an off-centre focal
//     point so the pigment pools to one side.
//  2. VARIED COLOUR. Hue, saturation, lightness and opacity are all
//     drawn from the card's seed within a range, so no two washes
//     are the same colour — rather than repeating two fixed tints.
//  3. VARIED COUNT AND PLACEMENT. Two to four washes per card, at
//     seeded positions and sizes, some running off the edge.
//
// Everything derives from one hashed seed, so a card repaints
// identically rather than re-rolling on every render.
// ============================================================
import {
  useEffect,
  useId,
  useMemo,
  useState,
  type ElementType,
  type ReactNode,
} from "react";
import rough from "roughjs";
import { useTheme } from "../../context/ThemeContext";

// At roughness 1.8 strokes land up to ~10px outside the drawn
// rectangle, i.e. ~2px past the element box. That is deliberate: a
// drawn line strays outside its box. The SVG is overflow:visible and
// the tightest grid gap is 16px, so neighbours never collide.
const PAD = 8;

// Written out in full rather than built as `sketch-${kind}`: Tailwind
// scans source text for class names, and a runtime-assembled string is
// invisible to it — these rules were silently purged from the build.
const PAINT = {
  fill: "sketch-fill",
  stroke: "sketch-stroke",
  hachure: "sketch-hachure",
} as const;

/** FNV-1a — a stable seed from the card's title. */
function seedFrom(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h) % 100000;
}

/** Deterministic PRNG so a card's washes never re-roll between renders. */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * An irregular closed blob. Pigment pools in rounded, lopsided shapes,
 * never in rectangles — a rough-edged rect still reads as a rect.
 */
function blobPath(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  rand: () => number
): string {
  const steps = 10;
  const pts: Array<[number, number]> = [];
  for (let i = 0; i < steps; i += 1) {
    const a = (i / steps) * Math.PI * 2;
    const wob = 0.62 + rand() * 0.62;
    pts.push([cx + Math.cos(a) * rx * wob, cy + Math.sin(a) * ry * wob]);
  }
  // Closed Catmull-Rom-ish curve through the points: smooth, organic
  // edges rather than the straight segments a polygon would give.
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

/** Pigments sampled from, rather than two fixed tints. */
const HUES_LIGHT = [205, 196, 32, 44, 168, 258, 350];
const HUES_DARK = [205, 196, 34, 168, 258];

interface Wash {
  id: string;
  d: string;
  color: string;
  mid: string;
  opacity: number;
  fx: number;
  fy: number;
}

interface FramePath {
  key: string;
  d: string;
  kind: keyof typeof PAINT;
}

interface SketchCardProps {
  children: ReactNode;
  /** Stable per card — same wobble and the same wash every render. */
  seed: string;
  className?: string;
  as?: ElementType;
  roughness?: number;
  /** Diagonal pencil shading, Excalidraw-style. */
  hachure?: boolean;
}

export default function SketchCard({
  children,
  seed,
  className = "",
  as: Tag = "div",
  roughness = 1.8,
  hachure = false,
}: SketchCardProps) {
  const [el, setEl] = useState<HTMLElement | null>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const { isDark } = useTheme();
  // Gradient ids must be unique per instance or cards would share washes.
  const uid = useId().replace(/:/g, "");

  useEffect(() => {
    if (!el) return;
    const measure = () => {
      // Snap to 4px steps: without this every sub-pixel reflow would
      // regenerate the geometry and the outline would visibly crawl.
      setSize({
        w: Math.round(el.offsetWidth / 4) * 4,
        h: Math.round(el.offsetHeight / 4) * 4,
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [el]);

  const { paths, washes } = useMemo(() => {
    const w = size.w - PAD * 2;
    const h = size.h - PAD * 2;
    if (w <= 0 || h <= 0) return { paths: [] as FramePath[], washes: [] as Wash[] };

    const gen = rough.generator();
    const numericSeed = seedFrom(seed);
    const rand = rng(numericSeed);

    // Paint goes down first and the ink line on top, as it would on
    // paper. rough returns the fill pass with stroke:none and the
    // outline with fill:none, so split them and re-join at the end.
    const under: FramePath[] = [];
    const ink: FramePath[] = [];
    const shape = gen.rectangle(PAD, PAD, w, h, {
      seed: numericSeed,
      roughness,
      bowing: 1.7,
      strokeWidth: 2.4,
      stroke: "#000",
      fill: "#fff",
      fillStyle: "solid",
    });
    gen.toPaths(shape).forEach((p, i) => {
      const isFill = Boolean(p.fill && p.fill !== "none");
      (isFill ? under : ink).push({
        key: `s${i}`,
        d: p.d,
        kind: isFill ? "fill" : "stroke",
      });
    });

    const palette = isDark ? HUES_DARK : HUES_LIGHT;
    const count = 2 + Math.floor(rand() * 3); // 2–4, so cards differ
    const out: Wash[] = [];

    for (let i = 0; i < count; i += 1) {
      const hue = palette[Math.floor(rand() * palette.length)];
      // Each wash gets its own saturation/lightness, so even two washes
      // of the same hue are not the same paint.
      // Dark-mode ranges are capped: washes lighten a dark card, and
      // four stacked at the old maxima dropped white body text to
      // 3.73:1. These ceilings hold it at 5.01:1 in that worst case.
      const sat = isDark ? 24 + rand() * 18 : 62 + rand() * 30;
      const light = isDark ? 24 + rand() * 12 : 70 + rand() * 16;
      const core = `hsl(${hue} ${sat.toFixed(0)}% ${light.toFixed(0)}%)`;

      // Allowed to drift past the edges — paint does not respect the box.
      const cx = PAD + w * (-0.05 + rand() * 1.1);
      const cy = PAD + h * (-0.05 + rand() * 1.1);
      const rx = w * (0.26 + rand() * 0.3);
      const ry = h * (0.24 + rand() * 0.32);

      out.push({
        id: `${uid}-w${i}`,
        d: blobPath(cx, cy, rx, ry, rand),
        color: core,
        mid: core,
        opacity: isDark ? 0.24 + rand() * 0.22 : 0.42 + rand() * 0.26,
        // Off-centre focal point: pigment pools to one side of a wash.
        fx: 0.32 + rand() * 0.38,
        fy: 0.3 + rand() * 0.4,
      });
    }

    if (hachure) {
      const shade = gen.rectangle(PAD, PAD, w, h, {
        seed: numericSeed + 1,
        roughness: 1,
        stroke: "none",
        fill: "#000",
        fillStyle: "hachure",
        hachureAngle: -41,
        hachureGap: 9,
        fillWeight: 0.8,
      });
      gen.toPaths(shade).forEach((p, i) => {
        under.push({ key: `h${i}`, d: p.d, kind: "hachure" });
      });
    }

    return { paths: [...under, ...ink], washes: out };
  }, [size.w, size.h, seed, roughness, hachure, isDark, uid]);

  const fillPaths = paths.filter((p) => p.kind === "fill");
  const overPaths = paths.filter((p) => p.kind !== "fill");

  return (
    <Tag ref={setEl} className={`sketch-card ${className}`}>
      {size.w > 0 && size.h > 0 && (
        <svg
          className="sketch-card__frame"
          aria-hidden="true"
          focusable="false"
          viewBox={`0 0 ${size.w} ${size.h}`}
          preserveAspectRatio="none"
        >
          <defs>
            {washes.map((wash) => (
              <radialGradient
                key={wash.id}
                id={wash.id}
                cx="50%"
                cy="50%"
                r="62%"
                fx={`${(wash.fx * 100).toFixed(0)}%`}
                fy={`${(wash.fy * 100).toFixed(0)}%`}
              >
                <stop offset="0%" stopColor={wash.color} stopOpacity={wash.opacity} />
                <stop
                  offset="48%"
                  stopColor={wash.mid}
                  stopOpacity={wash.opacity * 0.62}
                />
                {/* Fades to nothing: this is what feathers the edge. */}
                <stop offset="100%" stopColor={wash.color} stopOpacity={0} />
              </radialGradient>
            ))}
            <clipPath id={`${uid}-clip`}>
              {fillPaths.map((p) => (
                <path key={p.key} d={p.d} />
              ))}
            </clipPath>
          </defs>

          {/* card body */}
          {fillPaths.map((p) => (
            <path key={p.key} d={p.d} className={PAINT[p.kind]} />
          ))}

          {/* washes, clipped to the drawn shape so paint stays on the card */}
          <g clipPath={`url(#${uid}-clip)`}>
            {washes.map((wash) => (
              <path key={wash.id} d={wash.d} fill={`url(#${wash.id})`} />
            ))}
          </g>

          {/* hachure, then the ink line on top */}
          {overPaths.map((p) => (
            <path key={p.key} d={p.d} className={PAINT[p.kind]} />
          ))}
        </svg>
      )}
      {children}
    </Tag>
  );
}
