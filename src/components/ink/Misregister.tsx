// ============================================================
// Misregister — the paper went through the drum a hair off.
//
// Renders the same run of text twice: a ghost plate in one ink,
// pushed 1-3px off true, and the real text on top in its own
// colour. The ghost is absolutely positioned over the live text's
// own box, so it costs no layout and cannot shift anything.
//
// Three rules keep this from reading as a mistake:
//
//  1. ONLY the ghost moves. The live text stays exactly on its
//     baseline, so nothing that has to be read is ever blurred or
//     doubled in a way that hurts legibility.
//  2. The offset comes from the element's SEED, not a constant, so
//     drift varies across the page. A uniform 2px everywhere reads
//     as a CSS bug; varied offsets read as a press.
//  3. The ghost is aria-hidden, so the text is announced once.
// ============================================================
import type { ReactNode } from "react";
import { regClass } from "../../lib/inkClass";
import type { Ink } from "../../lib/halftone";
import { INK_VAR } from "../../lib/halftone";

interface MisregisterProps {
  children: ReactNode;
  /** Which ink the out-of-register ghost plate prints in. */
  ink?: Ink;
  /** Stable string — decides which of the five offset slots is used. */
  seed: string;
  /** Element to render. Inline-block by default so the ghost can box. */
  as?: "span" | "div" | "h1" | "h2" | "h3" | "p";
  className?: string;
}

export default function Misregister({
  children,
  ink = 1,
  seed,
  as: Tag = "span",
  className = "",
}: MisregisterProps) {
  const reg = regClass(seed);

  return (
    <Tag className={`relative inline-block ${className}`}>
      <span
        aria-hidden="true"
        className={`misreg overprint ${reg} pointer-events-none absolute inset-0 select-none`}
        style={{ color: INK_VAR[ink], opacity: "var(--coverage)" }}
      >
        {children}
      </span>
      {/* The live run. Dead on register, full contrast. */}
      <span className="relative">{children}</span>
    </Tag>
  );
}
