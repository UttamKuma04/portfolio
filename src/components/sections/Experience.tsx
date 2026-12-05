// ============================================================
// Experience: a reverse-chronological table. Dates in mono and
// tabular, role and company, then the bullets.
//
// This is the ONLY section with metric strips, because it is the
// only part of the data that contains real numbers. Each figure
// below is transcribed verbatim from a responsibility line in
// resumeData.ts and carries a `source` naming it. Nothing here is
// computed, rounded or inferred.
//
// The hover-to-expand behaviour is gone. Collapsing the
// achievements hid the densest information on the page behind an
// interaction, and "dense and legible" means showing it.
// ============================================================
import { experience } from "../../data/resumeData";
import { MetricStrip, SectionLabel } from "../docs";
import type { Metric } from "../docs";

// ── Real metrics, by company. Keyed so a role with no measured
// outcome simply has no entry and renders no strip. ──
const METRICS: Record<string, Metric[]> = {
  "CreditXchange.AI": [
    {
      value: "−15%",
      label: "Exec latency",
      source:
        'responsibilities[0]: "reducing trade execution latency by 15%"',
    },
    {
      value: "+30%",
      label: "ETL throughput",
      source: 'responsibilities[1]: "improving throughput by 30%"',
    },
  ],
  "Growth for Impact": [
    {
      value: "10,000+",
      label: "Company datasets",
      source:
        'responsibilities[0]: "datasets from 10,000+ companies"',
    },
  ],
};

const MONTHS = [
  "january", "february", "march", "april", "may", "june",
  "july", "august", "september", "october", "november", "december",
];

/**
 * Sort key from the end of a period string like
 * "July 2025 - October 2025". The data is not stored in
 * chronological order, and the section is specified as
 * reverse-chronological, so it is sorted here rather than
 * relying on the array order. Unparseable periods sort last and
 * keep their relative order.
 */
function endKey(period: string): number {
  // Date ranges use a plain hyphen, so splitting on it is enough.
  const tail = period.split("-").pop()?.trim() ?? "";
  const year = Number(tail.match(/\d{4}/)?.[0]);
  if (!year) return -1;
  const month = MONTHS.findIndex((m) => tail.toLowerCase().startsWith(m));
  return year * 12 + (month === -1 ? 0 : month);
}

export default function Experience() {
  const roles = [...experience].sort((a, b) => endKey(b.period) - endKey(a.period));

  return (
    <section id="experience" className="section">
      <SectionLabel>03 / Experience</SectionLabel>
      <h2 className="mt-4 text-24">Experience</h2>

      <p className="prose mt-6 text-16">
        Two roles so far: algorithmic trading infrastructure, then data
        pipelines for a job platform.
      </p>

      <table className="data-table table-stack mt-12">
        <caption className="sr-only">
          Work experience, most recent first
        </caption>
        <thead>
          <tr>
            <th scope="col" className="sm:w-[11rem]">
              Period
            </th>
            <th scope="col">Role</th>
          </tr>
        </thead>
        <tbody>
          {roles.map((role) => (
            <tr key={role.company}>
              <th scope="row" data-label="Period" className="align-top">
                <span className="block font-mono text-13 font-normal tnum text-ink-secondary">
                  {role.period}
                </span>
                <span className="section-label mt-2">{role.type}</span>
              </th>

              <td data-label="Role">
                <h3 className="text-20">{role.company}</h3>
                <p className="mt-1 text-14 text-ink-secondary">{role.role}</p>
                <p className="mt-1 text-13 text-ink-muted">{role.location}</p>

                <ul className="doc-list mt-4">
                  {role.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                {/* Renders only for roles present in METRICS above. */}
                <MetricStrip
                  className="mt-6"
                  label={`${role.company} measured outcomes`}
                  metrics={METRICS[role.company] ?? []}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
