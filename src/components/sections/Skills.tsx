// ============================================================
// Skills — two scrolling rows of logo tiles, then the same stack
// grouped into cards. Each marquee track is rendered twice and
// translated -50% for a seamless loop; it pauses on hover.
// ============================================================
import { skills } from "../../data/resumeData";
import SectionHeader from "../ui/SectionHeader";
import Reveal from "../ui/Reveal";
import SketchCard from "../ui/SketchCard";
import { TechIcon } from "../ui/TechIcon";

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

function TechTile({ name }: { name: string }) {
  return (
    <div className="flex w-[108px] shrink-0 flex-col items-center gap-2.5">
      <div className="tech-tile h-[72px] w-[72px]">
        <TechIcon name={name} className="h-8 w-8" />
      </div>
      {/* w-full is load-bearing: without it the span sizes to max-content
          and long names like "Django REST Framework" spill past the 108px
          tile onto their neighbours. Fixed height keeps tiles aligned. */}
      <span className="h-8 w-full overflow-hidden break-words text-center font-mono text-[11px] leading-tight text-secondary-light dark:text-white/75">
        {name}
      </span>
    </div>
  );
}

function MarqueeRow({ items, reverse }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="marquee-mask overflow-hidden py-2">
      <div
        className="marquee gap-4"
        style={reverse ? { animationDirection: "reverse" } : undefined}
      >
        {/* Track rendered twice for a seamless -50% loop */}
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 gap-4 pr-4">
            {items.map((item) => (
              <TechTile key={`${copy}-${item}`} name={item} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeader
        title="Tech Stack"
        subtitle="Everything here has shipped in a project or at work."
      />

      {/* Decorative: the grouped cards below are the real, readable
          list, so the marquee is hidden from assistive tech rather
          than announcing all 61 skills a second time. */}
      <Reveal className="mb-14 space-y-2">
        <div aria-hidden="true">
          <MarqueeRow items={ROWS[0]} />
          <MarqueeRow items={ROWS[1]} reverse />
        </div>
      </Reveal>

      <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {GROUPS.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.05} className="h-full">
            <SketchCard seed={group.title} className="h-full p-5">
              <div className="mb-4 flex items-baseline justify-between gap-2 border-b-2 border-ink/20 pb-3 dark:border-white/20">
                <h3 className="font-mono text-sm text-ink dark:text-white">
                  {group.title}
                </h3>
                <span className="font-mono text-[10px] text-ink/60 dark:text-white/60">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </div>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 font-mono text-xs text-ink/85 dark:text-white/85"
                  >
                    <TechIcon name={item} className="h-4 w-4" />
                    <span className="min-w-0 truncate">{item}</span>
                  </li>
                ))}
              </ul>
            </SketchCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
