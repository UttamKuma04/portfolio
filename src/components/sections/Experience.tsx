// ============================================================
// Experience — centred timeline, cards alternating left/right.
// Achievements stay collapsed until the card is hovered, which
// keeps the spine scannable. On small screens (no hover) they
// are always open, and focus-within opens them for keyboards.
// ============================================================
import { FiMapPin, FiCalendar, FiArrowRight } from "react-icons/fi";
import { experience } from "../../data/resumeData";
import SectionHeader from "../ui/SectionHeader";
import Reveal from "../ui/Reveal";
import SketchCard from "../ui/SketchCard";
import Badge from "../ui/Badge";
import { Icon } from "../ui/IconMap";

const STACK: Record<string, string[]> = {
  "CreditXchange.AI": ["Python", "Django", "Pandas", "AWS S3", "Redis"],
  "Growth for Impact": ["Python", "ETL", "SMTP", "PostgreSQL"],
};

export default function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeader
        title="Experience"
        subtitle="Production work across algorithmic trading, data engineering and AI-integrated backends. Hover a role to expand its achievements."
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Timeline spine */}
        <div
          className="absolute bottom-0 left-1/2 top-0 hidden w-0.5 -translate-x-1/2 bg-primary/20 dark:bg-white/20 md:block"
          aria-hidden="true"
        />

        <div className="space-y-12">
          {experience.map((exp, index) => {
            const onLeft = index % 2 === 0;
            return (
              <Reveal key={exp.company} delay={index * 0.1}>
                <div className="group relative">
                  {/* Spine node */}
                  <div
                    className="absolute left-1/2 top-6 z-10 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-page bg-primary transition-transform group-hover:scale-150 dark:bg-white md:block"
                    aria-hidden="true"
                  />

                  <div
                    className={
                      onLeft
                        ? "md:mr-auto md:w-[calc(50%-2rem)] md:pr-8"
                        : "md:ml-auto md:w-[calc(50%-2rem)] md:pl-8"
                    }
                  >
                    <SketchCard seed={exp.company} className="p-6">
                      <div className="flex items-start gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center sketch-badge border-2 border-ink bg-page text-ink dark:text-white">
                          <Icon iconKey={exp.iconKey} className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-mono text-xl text-ink dark:text-white">
                            {exp.company}
                          </h3>
                          <p className="mt-1 font-mono text-sm text-ink/80 dark:text-white/85">
                            {exp.role}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-ink/70 dark:text-white/70">
                        <span className="inline-flex items-center gap-1.5">
                          <FiCalendar className="h-3 w-3" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <FiMapPin className="h-3 w-3" />
                          {exp.location}
                        </span>
                        <Badge label={exp.type} size="sm" />
                      </div>

                      {/* Stack */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {(STACK[exp.company] ?? []).map((tech) => (
                          <Badge key={tech} label={tech} size="sm" />
                        ))}
                      </div>

                      {/* Expands on hover (always open where hover doesn't exist) */}
                      <div className="max-h-[2000px] overflow-hidden opacity-100 transition-all duration-500 ease-in-out md:max-h-0 md:opacity-0 md:group-focus-within:max-h-[2000px] md:group-focus-within:opacity-100 md:group-hover:max-h-[2000px] md:group-hover:opacity-100">
                        <div className="mt-6 space-y-3 border-t-2 border-ink/20 pt-6 dark:border-white/20">
                          <p className="font-mono text-[10px] uppercase tracking-widest text-ink/60 dark:text-white/60">
                            Key achievements
                          </p>
                          <ul className="space-y-3">
                            {exp.responsibilities.map((resp) => (
                              <li
                                key={resp}
                                className="flex gap-2 font-mono text-sm leading-relaxed text-ink/85 dark:text-white/85"
                              >
                                <FiArrowRight className="mt-1 h-3 w-3 shrink-0" />
                                <span>{resp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </SketchCard>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
