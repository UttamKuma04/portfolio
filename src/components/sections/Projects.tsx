// ============================================================
// Projects: documentation entries. Uniform, table-like: title,
// one-line summary, stack as mono tokens, outcome bullets, and
// links to repo and live.
//
// ┌─ ON METRIC STRIPS: THERE ARE NONE HERE, DELIBERATELY ───┐
// │ The brief asks for a metric strip on projects "with      │
// │ genuine measurable results". No project in                │
// │ resumeData.ts contains a single measurable number. Not   │
// │ an uptime figure, not a latency percentile, not a         │
// │ throughput count. Checked every description and every     │
// │ features[] entry across all six.                          │
// │                                                           │
// │ So nothing is rendered. Writing "99.9% UPTIME" under      │
// │ PingBEAT would be trivially easy and completely           │
// │ fabricated, and one invented figure would discredit the   │
// │ three real ones in the Experience table above.            │
// │                                                           │
// │ // TODO: supply real metrics. To add one, put a figure    │
// │ // you can stand behind in PROJECT_METRICS below, keyed   │
// │ // by project title, with a `source` saying where it came │
// │ // from (a dashboard, a load test, a billing page).       │
// │ // MetricStrip renders nothing until then.                │
// └───────────────────────────────────────────────────────────┘
//
// Sparklines are absent for the same reason: a sparkline needs a
// time series, and there is no time-series data here at all.
// ============================================================
import { useMemo, useState } from "react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { projects } from "../../data/resumeData";
import Button from "../ui/Button";
import { MetricStrip, MonoToken, SectionLabel, StatusDot } from "../docs";
import type { Metric } from "../docs";

// Empty on purpose. See the block comment above before adding.
// TODO: supply real metric
const PROJECT_METRICS: Record<string, Metric[]> = {};

/**
 * Deployment state, derived from the data and nothing else.
 *
 * `liveDemo: "#"` is the sentinel resumeData uses for "no public
 * deployment". This reports whether a live URL EXISTS. It is not
 * an uptime check, because nothing here polls anything, and a
 * green dot that implied "up right now" would be an invented
 * instrument reading.
 */
function deployment(liveDemo: string) {
  return liveDemo && liveDemo !== "#"
    ? { status: "ok" as const, label: "Live deployment" }
    : { status: "warn" as const, label: "Source only, no live deployment" };
}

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
      <SectionLabel>04 / Projects</SectionLabel>
      <h2 className="mt-4 text-24">Projects</h2>

      <p className="prose mt-6 text-16">
        Monitoring, data review, CRM, proctoring, pharmacy and commerce. Four
        are live.
      </p>

      {categories.length > 2 && (
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              aria-pressed={active === category}
              className="btn"
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {/* Uniform entries separated by hairlines. No cards, no grid. */}
      <ul className="mt-12">
        {filtered.map((project) => {
          const deploy = deployment(project.liveDemo);

          return (
            <li
              key={project.title}
              className="border-t py-8 first:border-t-0 first:pt-0"
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
                <h3 className="text-20">{project.title}</h3>
                <StatusDot status={deploy.status} label={deploy.label} />
                <span className="section-label ml-auto">{project.category}</span>
              </div>

              <p className="mt-1 text-14 text-ink-muted">{project.subtitle}</p>

              <p className="prose mt-4 text-16">{project.description}</p>

              <ul className="doc-list mt-4">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              {/* Stack as mono tokens. */}
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <li key={tech}>
                    <MonoToken>{tech}</MonoToken>
                  </li>
                ))}
              </ul>

              {/* Renders nothing: PROJECT_METRICS is empty until real
                  figures exist. Wired up so adding one is a data edit. */}
              <MetricStrip
                className="mt-6"
                label={`${project.title} measured outcomes`}
                metrics={PROJECT_METRICS[project.title] ?? []}
              />

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiGithub className="h-4 w-4" aria-hidden="true" />
                  Repository
                </Button>

                {project.liveDemo !== "#" ? (
                  <Button
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live
                    <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                ) : (
                  <span className="section-label">No public deployment</span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
