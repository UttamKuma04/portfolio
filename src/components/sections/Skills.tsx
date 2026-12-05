// ============================================================
// Skills — two drifting rows of stamped chips, then the same
// stack grouped into hand-cut shapes.
//
// The marquee mechanic is unchanged (each track rendered twice and
// translated -50% for a seamless loop, paused on hover); what
// changed is that the tiles are now hand-stamped ink chips rather
// than bordered squares.
//
// Each group's shape is assigned an ink by position, so the grid
// cycles pink / blue / yellow across the three drums instead of
// repeating one colour.
// ============================================================
import { skills } from "../../data/resumeData";
import SectionHeader from "../ui/SectionHeader";
import { Halftone, InkReveal, InkShape } from "../ink";
import { TechIcon } from "../ui/TechIcon";
import { hashSeed, tilt } from "../../lib/press";
import { CHIP_CLASS } from "../../lib/inkClass";

const GROUPS: { title: string; items: string[] }[] = [
  { title: "Languages", items: skills.languages },
  { title: "Backend", items: skills.backend },
  { title: "Databases", items: skills.databases },
  { title: "Cloud & DevOps", items: skills.cloudDevOps },
  { title: "System Design", items: skills.systemDesign },
  { title: "Frontend", items: skills.frontend },
  { title: "Tooling & AI", items: skills.aiTools },
  { title: "Fundamentals", items: skills.coreConcepts },
];

const ALL = GROUPS.flatMap((g) => g.items);
const HALF = Math.ceil(ALL.length / 2);
const ROWS = [ALL.slice(0, HALF), ALL.slice(HALF)];

/** A hand-stamped tech chip: flat ink, tilted, misregistered plate. */
function StampedTech({ name }: { name: string }) {
  const ink = ((hashSeed(name) % 3) + 1) as 1 | 2 | 3;
  return (
    <span
      className={`chip ${CHIP_CLASS[ink]} shrink-0 px-3 py-2`}
      style={{ ["--chip-tilt" as string]: `${tilt(name, 1.5)}deg` }}
    >
      <span aria-hidden="true" className="chip__fill" />
      <span className="chip__label text-sm font-bold">
        <TechIcon name={name} className="h-4 w-4" />
        {name}
      </span>
    </span>
  );
}

function MarqueeRow({ items, reverse }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="marquee-mask overflow-hidden py-2.5">
      <div
        className="marquee gap-3"
        style={reverse ? { animationDirection: "reverse" } : undefined}
      >
        {/* Track rendered twice for a seamless -50% loop */}
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 gap-3 pr-3">
            {items.map((item) => (
              <StampedTech key={`${copy}-${item}`} name={item} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section plate-group">
      <Halftone
        ink={1}
        pitch="coarse"
        className="hidden sm:block right-[-12%] top-[6%] h-80 w-80 rounded-blob-c"
      />

      <div className="above-plate">
        <SectionHeader
          kicker="chapter two"
          title="Tech Stack"
          subtitle="Everything here has shipped in a project or at work."
          spot="pipeline"
        />

        {/* Decorative: the grouped shapes below are the real,
            readable list, so the marquee is hidden from assistive
            tech rather than announcing all 61 skills a second time. */}
        <InkReveal layer={0} className="mb-16">
          <div aria-hidden="true">
            <MarqueeRow items={ROWS[0]} />
            <MarqueeRow items={ROWS[1]} reverse />
          </div>
        </InkReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {GROUPS.map((group, i) => (
            <InkReveal key={group.title} layer={i % 3} className="h-full">
              <InkShape
                seed={group.title}
                ink={((i % 3) + 1) as 1 | 2 | 3}
                edgeInk={(((i + 2) % 3) + 1) as 1 | 2 | 3}
                pitch="fine"
                interactive
                className="h-full p-6"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-xl">{group.title}</h3>
                  {/* The count set as a painted numeral, small. */}
                  <span
                    className="font-display text-2xl font-extrabold leading-none text-op13"
                    aria-hidden="true"
                  >
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="rule-dots mt-4" aria-hidden="true" />

                <ul className="mt-5 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-body">
                      <TechIcon name={item} className="h-4 w-4" />
                      <span className="min-w-0 truncate">{item}</span>
                    </li>
                  ))}
                </ul>
              </InkShape>
            </InkReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
