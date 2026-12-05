// ============================================================
// Projects — each entry is a book spread, not a card in a grid.
//
// The two-up grid is gone. Every project now gets a full-width
// row with an oversized painted numeral, a flat ink shape printed
// behind the title, and the blurb set as a picture-book line. The
// spreads alternate which side the numeral and illustration sit
// on, so turning down the page feels like turning a page.
//
// This is the one layout change in the pass, and it is the point
// of the brief: the old uniform grid was the generic-portfolio
// shape the aesthetic is trying to get away from. The content per
// project is identical — title, subtitle, blurb, three features,
// stack, links.
// ============================================================
import { useMemo, useState } from "react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { projects } from "../../data/resumeData";
import SectionHeader from "../ui/SectionHeader";
import Badge from "../ui/Badge";
import { Halftone, InkReveal, Misregister, SpotIllustration } from "../ink";
import type { SpotName } from "../ink";
import { hashSeed, tilt } from "../../lib/press";

// A naive spot per project category, chosen from the set rather
// than drawn per project — ten illustrations, one visual family.
const SPOT_BY_INDEX: SpotName[] = [
  "server",
  "signal",
  "cloud",
  "terminal",
  "stack",
  "pipeline",
];

export default function Projects() {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    []
  );
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="section plate-group">
      <Halftone
        ink={3}
        pitch="coarse"
        className="hidden sm:block right-[-10%] top-[3%] h-72 w-72 rounded-blob"
      />

      <div className="above-plate">
        <SectionHeader
          kicker="chapter four"
          title="Projects"
          subtitle="Monitoring, data review, CRM, proctoring and commerce — each built end to end. Two are live; the rest ship with source."
          spot="server"
        />

        {categories.length > 2 && (
          <InkReveal layer={0} className="mb-16">
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActive(category)}
                  aria-pressed={active === category}
                  className={`press-btn press-btn-sm ${
                    active === category ? "press-btn-ink" : ""
                  }`}
                  style={{ ["--btn-tilt" as string]: `${tilt(category, 1.3)}deg` }}
                >
                  <span aria-hidden="true" className="press-btn__fill" />
                  <span className="press-btn__label">{category}</span>
                </button>
              ))}
            </div>
          </InkReveal>
        )}

        <div className="space-y-20 sm:space-y-24">
          {filtered.map((project, index) => {
            const flip = index % 2 === 1;
            // Pink or yellow only, never blue. The title sits ON this
            // plate in the darkest overprint, which measures 5.05:1
            // over pink and 9.43:1 over yellow — but only 2.43:1 over
            // blue. Blue is a fine plate to print, just not one to
            // print words on in light mode.
            const plateInk = hashSeed(project.title) % 2 === 0 ? 1 : 3;

            return (
              <InkReveal key={project.title} layer={index % 3}>
                <article className="relative">
                  <div
                    className={`flex flex-col gap-7 md:flex-row md:items-start md:gap-12 ${
                      flip ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    {/* ── The numeral and the spot illustration ──
                        The numeral is aria-hidden: the spread order
                        is already carried by the list itself, and
                        announcing "01" before every title is noise. */}
                    <div className="flex shrink-0 items-center gap-5 md:w-40 md:flex-col md:items-start md:gap-4">
                      <span className="numeral" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <SpotIllustration
                        name={SPOT_BY_INDEX[index % SPOT_BY_INDEX.length]}
                        className="h-20 w-20 sm:h-28 sm:w-28"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      {/* The title, with a flat ink shape printed
                          behind it and a ghost plate a hair off. */}
                      <h3 className="text-[1.9rem] leading-tight sm:text-4xl">
                        <span
                          className="ink-behind"
                          style={{
                            ["--plate-color" as string]: `var(--ink-${plateInk}-p)`,
                            ["--plate-tilt" as string]: `${tilt(project.title, 1.4)}deg`,
                          }}
                        >
                          <Misregister seed={project.title} ink={2}>
                            {project.title}
                          </Misregister>
                        </span>
                      </h3>

                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <p className="label-cap">{project.subtitle}</p>
                        <Badge label={project.category} size="sm" />
                      </div>

                      {/* The picture-book line. */}
                      <p className="caption mt-5 max-w-[56ch] text-base">
                        {project.description}
                      </p>

                      <ul className="mt-6 space-y-2.5">
                        {project.features.slice(0, 3).map((feature) => (
                          <li key={feature} className="flex gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-[0.55rem] h-2 w-2 shrink-0 rounded-blob bg-op13"
                            />
                            <span className="copy text-[0.9375rem]">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <Badge key={tech} label={tech} size="sm" />
                        ))}
                      </div>

                      <div className="rule-dots mt-8" aria-hidden="true" />

                      <div className="mt-6 flex flex-wrap items-center gap-4">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 font-bold text-accent underline decoration-2 underline-offset-4"
                        >
                          <FiGithub className="h-4 w-4" aria-hidden="true" />
                          Source
                        </a>
                        {project.liveDemo !== "#" ? (
                          <a
                            href={project.liveDemo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/link inline-flex items-center gap-2 font-bold text-accent underline decoration-2 underline-offset-4"
                          >
                            Live demo
                            <FiArrowUpRight
                              className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </a>
                        ) : (
                          <span className="label-cap">demo soon</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* A thick dotted band closes the spread. */}
                  <div className="rule-dots mt-16 opacity-70" aria-hidden="true" />
                </article>
              </InkReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
