// ============================================================
// Credentials: a two-column table. Year in mono and tabular so
// the column aligns, then the credential and its issuer.
// ============================================================
import { certifications } from "../../data/resumeData";
import { SectionLabel } from "../docs";

export default function Certifications() {
  // Most recent first; the year is the only ordering signal here.
  const rows = [...certifications].sort((a, b) => b.year.localeCompare(a.year));

  return (
    <section id="certifications" className="section">
      <SectionLabel>05 / Credentials</SectionLabel>
      <h2 className="mt-4 text-24">Credentials</h2>

      <p className="prose mt-6 text-16">
        Completed coursework in Python, Django, AWS and containers.
      </p>

      <table className="data-table table-stack mt-12">
        <caption className="sr-only">Certifications, most recent first</caption>
        <thead>
          <tr>
            <th scope="col" className="sm:w-[6rem]">Year</th>
            <th scope="col">Credential</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((cert) => (
            <tr key={cert.title}>
              <th scope="row" data-label="Year" className="align-top">
                <span className="block font-mono text-13 font-normal tnum text-ink-secondary">
                  {cert.year}
                </span>
              </th>
              <td data-label="Credential">
                <p className="text-16 text-ink-strong">{cert.title}</p>
                <p className="mt-1 text-14 text-ink-muted">{cert.issuer}</p>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
