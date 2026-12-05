// ============================================================
// About: prose at a capped measure, then a definition table of
// the facts. No cards: the summary is just text, and the details
// are label/value pairs separated by hairlines.
// ============================================================
import { education, personalInfo } from "../../data/resumeData";
import { DefinitionTable, MonoToken, SectionLabel } from "../docs";
import type { DefinitionRow } from "../docs";

export default function About() {
  const edu = education[0];

  const details: DefinitionRow[] = [
    { term: "Location", definition: personalInfo.location },
    {
      term: "Email",
      definition: (
        <a href={`mailto:${personalInfo.email}`} className="break-all">
          {personalInfo.email}
        </a>
      ),
    },
    {
      term: "Phone",
      definition: (
        <a href={`tel:${personalInfo.phone.replace(/\s/g, "")}`} className="tnum">
          {personalInfo.phone}
        </a>
      ),
    },
    {
      term: "GitHub",
      definition: (
        <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
          github.com/UttamKuma04
        </a>
      ),
    },
    {
      term: "Education",
      definition: (
        <div>
          <p className="text-14 text-ink-strong">{edu.degree}</p>
          <p className="mt-1 text-14 text-ink-secondary">{edu.institution}</p>
          <p className="mt-1 text-13 text-ink-muted">
            <span className="tnum">{edu.period}</span> &middot; {edu.location}
          </p>
        </div>
      ),
    },
    {
      term: "Open to",
      definition: (
        <div className="flex flex-wrap gap-2">
          <MonoToken as="span">SDE</MonoToken>
          <MonoToken as="span">Backend engineering</MonoToken>
          <MonoToken as="span">Full-time</MonoToken>
        </div>
      ),
    },
  ];

  return (
    <section id="about" className="section">
      <SectionLabel>01 / About</SectionLabel>
      <h2 className="mt-4 text-24">Background</h2>

      <div className="prose mt-6 space-y-4 text-16">
        <p>{personalInfo.summary}</p>
        <p>
          What I'm looking for: an SDE or backend role where I own the API
          design and the data flow behind it. I want to keep working on Python
          services, pipelines that move a lot of rows, and the infrastructure
          around them.
        </p>
      </div>

      <DefinitionTable className="mt-12" rows={details} />
    </section>
  );
}
