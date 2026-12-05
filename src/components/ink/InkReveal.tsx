// ============================================================
// InkReveal — the sheet going through the drum, one ink per pass.
//
// A Riso prints one colour at a time: the paper runs through,
// picks up pink, runs through again for blue, again for yellow.
// This reveal is that, and nothing else:
//
//  * The stagger is per INK LAYER, not per item. Items are
//    assigned layer 0/1/2 and each layer lands 80ms after the one
//    before, so a grid assembles ink by ink rather than tile by
//    tile. Items sharing a layer appear together, as they would on
//    the same pass.
//  * Opacity moves in STEPS, not a fade (steps(3, end)), and the
//    only movement is the plate dropping the last few px into
//    register. No parallax, no spring, no easing theatre.
//  * IntersectionObserver + two CSS classes. No animation library
//    is involved: framer-motion would hand us exactly the eased,
//    continuous motion this aesthetic is trying not to have.
//
// prefers-reduced-motion is honoured in CSS (index.css §11) by
// printing every plate immediately — nothing to disable in JS.
// ============================================================
import { useEffect, useRef, useState, type ReactNode } from "react";

interface InkRevealProps {
  children: ReactNode;
  /**
   * Which drum pass this element rides. 0, 1 or 2 — the three inks.
   * Sections pass `index % 3` so a grid cycles through the passes.
   */
  layer?: number;
  /**
   * Legacy escape hatch: a delay in seconds, converted to the
   * nearest pass. Kept so call sites that used to think in seconds
   * still land on the 80ms press grid instead of off it.
   */
  delay?: number;
  /** Keep type fully opaque rather than at drum coverage. */
  solid?: boolean;
  className?: string;
}

export default function InkReveal({
  children,
  layer,
  delay,
  solid = true,
  className = "",
}: InkRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  // Seeded from the capability check rather than flipped inside the
  // effect: with no IntersectionObserver the plates must start DOWN,
  // or the content would be stuck at opacity 0 forever.
  const [printed, setPrinted] = useState(
    () => typeof IntersectionObserver === "undefined"
  );

  // Seconds -> pass index, so an old `delay={0.24}` becomes pass 3
  // rather than an arbitrary off-grid wait.
  const pass = layer ?? (delay ? Math.round(delay / 0.08) : 0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Already printed (no IntersectionObserver available) — nothing
    // to observe.
    if (typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setPrinted(true);
            io.disconnect();
          }
        }
      },
      // Fires a little before the element arrives, so the pass has
      // landed by the time it is properly in view.
      { rootMargin: "0px 0px -12% 0px", threshold: 0.01 }
    );

    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`ink-pass ${printed ? "is-printed" : ""} ${
        solid ? "pass-solid" : ""
      } ${className}`}
      style={{ ["--layer" as string]: pass % 3 }}
    >
      {children}
    </div>
  );
}
