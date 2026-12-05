// ============================================================
// Achievements: the highlights spread.
//
// Hand-cut shapes with the category printed as a small letterspaced
// label in one ink, and a star or signal spot illustration.
// ============================================================
import { achievements } from "../../data/resumeData";
import SectionHeader from "../ui/SectionHeader";
import { Halftone, InkReveal, InkShape, SpotIllustration } from "../ink";
import type { SpotName } from "../ink";
import { hashSeed } from "../../lib/press";

const SPOTS: SpotName[] = ["star", "signal", "cloud"];

export default function Achievements() {
  return (
    <section id="achievements" className="section plate-group">
      <Halftone
        ink={1}
        pitch="coarse"
        className="hidden sm:block right-[-10%] top-[18%] h-64 w-64 rounded-blob-b"
      />

      <div className="above-plate">
        <SectionHeader
          kicker="chapter six"
          title="Highlights"
          subtitle="What changed because of the work at both jobs, plus the projects that taught me the most."
          spot="star"
        />

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item, i) => (
            <li key={item.title} className="h-full">
              <InkReveal layer={i % 3} className="h-full">
                <InkShape
                  seed={item.title}
                  ink={((i % 3) + 1) as 1 | 2 | 3}
                  edgeInk={(((i + 2) % 3) + 1) as 1 | 2 | 3}
                  pitch="fine"
                  interactive
                  className="flex h-full flex-col p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <SpotIllustration
                      name={SPOTS[hashSeed(item.title) % SPOTS.length]}
                      className="h-12 w-12"
                    />
                    <span className="label-cap pt-1 text-right">{item.category}</span>
                  </div>

                  <h3 className="mt-5 text-lg leading-snug">{item.title}</h3>
                  <p className="copy mt-2.5 text-sm">{item.description}</p>
                </InkShape>
              </InkReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
