// ============================================================
// Projects — a uniform two-up grid.
// These cards all carry the same kind of content (title, blurb,
// three features, stack, links), so they get the same width. A
// bento of mixed spans was tried and reads as broken here: at
// col-span-1 the title and category badge both break mid-word,
// and the row stretches its wide neighbour to match.
// ============================================================
import { useMemo, useState } from "react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { projects } from "../../data/resumeData";
import SectionHeader from "../ui/SectionHeader";
import Reveal from "../ui/Reveal";
import SketchCard from "../ui/SketchCard";
import Badge from "../ui/Badge";
import { Icon } from "../ui/IconMap";

export default function Projects() {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    []
  );
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="section">
      <SectionHeader
        title="Projects"
        subtitle="Monitoring, data review, CRM, proctoring and commerce — each built end to end. Two are live; the rest ship with source."
      />

      {categories.length > 2 && (
        <Reveal className="mb-10 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActive(category)}
              aria-pressed={active === category}
              className={`btn-outline btn-sm font-mono ${
                active === category ? "btn-solid" : ""
              }`}
            >
              {category}
            </button>
          ))}
        </Reveal>
      )}

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((project, index) => (
          <Reveal
            key={project.title}
            delay={index * 0.08}
            className="h-full"
          >
            <SketchCard seed={project.title} className="flex h-full flex-col p-6" hachure>
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center sketch-badge border-2 border-ink bg-page text-ink dark:text-white">
                    <Icon iconKey={project.iconKey} className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate font-mono text-xl text-ink dark:text-white">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-ink/70 dark:text-white/70">
                      {project.subtitle}
                    </p>
                  </div>
                </div>
                <span className="shrink-0">
                  <Badge label={project.category} size="sm" />
                </span>
              </div>

              <p className="mt-5 font-mono text-sm leading-relaxed text-ink/85 dark:text-white/85">
                {project.description}
              </p>

              <ul className="mt-5 space-y-2">
                {project.features.slice(0, 3).map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-2 font-mono text-xs leading-relaxed text-ink/75 dark:text-white/75"
                  >
                    <span aria-hidden="true">&rarr;</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <Badge key={tech} label={tech} size="sm" />
                ))}
              </div>

              <div className="mt-auto flex items-center gap-4 border-t-2 border-ink/20 pt-5 dark:border-white/20">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-sm text-ink hover:underline dark:text-white"
                >
                  <FiGithub className="h-3.5 w-3.5" />
                  Source
                </a>
                {project.liveDemo !== "#" ? (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1.5 font-mono text-sm text-ink hover:underline dark:text-white"
                  >
                    Live demo
                    <FiArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5" />
                  </a>
                ) : (
                  <span className="font-mono text-xs text-ink/55 dark:text-white/55">
                    demo soon
                  </span>
                )}
              </div>
            </SketchCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
