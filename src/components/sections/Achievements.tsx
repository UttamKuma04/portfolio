// ============================================================
// Achievements — card grid with a mono category tag.
// ============================================================
import { achievements } from "../../data/resumeData";
import SectionHeader from "../ui/SectionHeader";
import Reveal from "../ui/Reveal";
import SketchCard from "../ui/SketchCard";
import { Icon } from "../ui/IconMap";

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <SectionHeader
        title="Highlights"
        subtitle="Measured outcomes from professional work, plus the projects that stretched the most."
      />

      <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.05} className="h-full">
            <SketchCard seed={item.title} className="flex h-full flex-col p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center sketch-badge border-2 border-ink bg-page text-ink dark:text-white">
                  <Icon iconKey={item.iconKey} className="h-4 w-4" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-ink/60 dark:text-white/60">
                  {item.category}
                </span>
              </div>
              <h3 className="mt-4 font-mono text-sm leading-snug text-ink dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 font-mono text-xs leading-relaxed text-ink/80 dark:text-white/80">
                {item.description}
              </p>
            </SketchCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
