// ============================================================
// SectionHeader — the page-opening of a picture book.
//
// A naive spot illustration, the title set large in the display
// face with a flat ink shape printed behind one word, and a single
// picture-book line underneath. The heading is misregistered: a
// ghost plate in one ink sits a couple of px off the live text.
//
// Left-aligned rather than centred — a centred heading over a
// generous cream margin reads as a slide deck, and the brief wants
// a printed page.
// ============================================================
import Reveal from "./Reveal";
import { Misregister, SpotIllustration } from "../ink";
import type { SpotName } from "../ink";
import { tilt } from "../../lib/press";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  /** Small letterspaced caps printed above the title, in one ink. */
  kicker?: string;
  /** The section's spot illustration. */
  spot?: SpotName;
}

export default function SectionHeader({
  title,
  subtitle,
  kicker,
  spot,
}: SectionHeaderProps) {
  return (
    <header className="mb-14 sm:mb-16">
      <div className="flex items-start gap-5 sm:gap-8">
        {spot && (
          <Reveal layer={0} className="shrink-0">
            <SpotIllustration
              name={spot}
              className="h-16 w-16 sm:h-24 sm:w-24"
            />
          </Reveal>
        )}

        <div className="min-w-0">
          {kicker && (
            <Reveal layer={0}>
              <p className="label-cap mb-3">{kicker}</p>
            </Reveal>
          )}

          <Reveal layer={1}>
            <h2 className="text-[2.6rem] leading-[1.02] sm:text-6xl">
              <Misregister seed={title} ink={1}>
                {title}
              </Misregister>
            </h2>
          </Reveal>

          {subtitle && (
            <Reveal layer={2}>
              {/* The picture-book line: one sentence, set in a single
                  ink, capped short so it reads as a caption and not
                  as the start of the body copy. */}
              <p
                className="caption mt-5 max-w-[52ch]"
                style={{ transform: `rotate(${tilt(`${title}-cap`, 0.5)}deg)` }}
              >
                {subtitle}
              </p>
            </Reveal>
          )}
        </div>
      </div>
    </header>
  );
}
