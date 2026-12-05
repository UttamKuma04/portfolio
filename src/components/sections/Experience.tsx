// ============================================================
// Experience: a centred spine with shapes alternating left and
// right. The spine is a band of ink-2 dots rather than a 2px
// line, and each node is a small flat ink disc.
//
// Achievements stay collapsed until the shape is hovered, which
// keeps the spine scannable. On small screens (no hover) they are
// always open, and focus-within opens them for keyboards. The
// behaviour is unchanged from before, only the surface is.
// ============================================================
import { FiMapPin, FiCalendar } from "react-icons/fi";
import { experience } from "../../data/resumeData";
import SectionHeader from "../ui/SectionHeader";
import Badge from "../ui/Badge";
import { Halftone, InkReveal, InkShape, SpotIllustration } from "../ink";

const STACK: Record<string, string[]> = {
  "CreditXchange.AI": ["Python", "Django", "Pandas", "AWS S3", "Redis"],
  "Growth for Impact": ["Python", "ETL", "SMTP", "PostgreSQL"],
};

/** A spot illustration per role, so the spine reads as a picture book. */
const SPOT = ["signal", "pipeline"] as const;

export default function Experience() {
  return (
    <section id="experience" className="section plate-group">
      <Halftone
        ink={2}
        pitch="coarse"
        className="hidden sm:block right-[-10%] top-[4%] h-64 w-64 rounded-blob-b"
      />

      <div className="above-plate">
        <SectionHeader
          kicker="chapter three"
          title="Experience"
          subtitle="Two roles so far: algorithmic trading infrastructure, then data pipelines for a job platform. Hover a role to open its achievements."
          spot="signal"
        />

        <div className="relative mx-auto max-w-6xl">
          {/* The spine: a 6px band of ink-2 dots. A printed rule. */}
          <div
            className="ht-2 absolute bottom-0 left-1/2 top-0 hidden w-1.5 -translate-x-1/2 overprint md:block"
            style={{ opacity: "var(--coverage)" }}
            aria-hidden="true"
          />

          <div className="space-y-16">
            {experience.map((exp, index) => {
              const onLeft = index % 2 === 0;
              return (
                <InkReveal key={exp.company} layer={index % 3}>
                  <div className="group relative">
                    {/* Spine node: a flat ink disc, hand-cut. Set in
                        op-13, not bare pink. The node marks position
                        on the timeline, so it owes 3:1 and pink on
                        cream is 2.98:1. */}
                    <div
                      className="absolute left-1/2 top-8 z-10 hidden h-5 w-5 -translate-x-1/2 rounded-blob bg-op13 md:block"
                      aria-hidden="true"
                    />

                    <div
                      className={
                        onLeft
                          ? "md:mr-auto md:w-[calc(50%-2.5rem)] md:pr-10"
                          : "md:ml-auto md:w-[calc(50%-2.5rem)] md:pl-10"
                      }
                    >
                      <InkShape
                        seed={exp.company}
                        ink={((index % 3) + 1) as 1 | 2 | 3}
                        edgeInk={(((index + 1) % 3) + 1) as 1 | 2 | 3}
                        interactive
                        className="p-7"
                      >
                        <div className="flex items-start gap-4">
                          <SpotIllustration
                            name={SPOT[index % SPOT.length]}
                            className="h-12 w-12"
                          />
                          <div className="min-w-0 flex-1">
                            <h3 className="text-2xl">{exp.company}</h3>
                            <p className="mt-1 font-semibold text-soft">{exp.role}</p>
                          </div>
                        </div>

                        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5">
                          <span className="label-cap inline-flex items-center gap-1.5">
                            <FiCalendar className="h-3 w-3" aria-hidden="true" />
                            {exp.period}
                          </span>
                          <span className="label-cap inline-flex items-center gap-1.5">
                            <FiMapPin className="h-3 w-3" aria-hidden="true" />
                            {exp.location}
                          </span>
                          <Badge label={exp.type} size="sm" />
                        </div>

                        {/* Stack */}
                        <div className="mt-5 flex flex-wrap gap-2">
                          {(STACK[exp.company] ?? []).map((tech) => (
                            <Badge key={tech} label={tech} size="sm" />
                          ))}
                        </div>

                        {/* Opens on hover; always open where hover
                            does not exist. */}
                        <div className="max-h-[2000px] overflow-hidden opacity-100 transition-all duration-500 ease-in-out md:max-h-0 md:opacity-0 md:group-focus-within:max-h-[2000px] md:group-focus-within:opacity-100 md:group-hover:max-h-[2000px] md:group-hover:opacity-100">
                          <div className="rule-dots mt-7" aria-hidden="true" />
                          <p className="label-cap mt-6">Key achievements</p>
                          <ul className="mt-3 space-y-3">
                            {exp.responsibilities.map((resp) => (
                              <li key={resp} className="flex gap-3 text-body">
                                {/* A printed dot, not an arrow glyph. */}
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-2 w-2 shrink-0 rounded-blob bg-ink2"
                                />
                                <span className="copy text-[0.9375rem]">{resp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </InkShape>
                    </div>
                  </div>
                </InkReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
