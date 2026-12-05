// ============================================================
// Tech stack: a definition table. Category label in mono on the
// left, the items as mono tokens on the right.
//
// The two scrolling marquee rows are gone. They duplicated this
// list, carried no information the table does not, were already
// aria-hidden from assistive tech, and were the single largest
// piece of pure motion on the page.
//
// Tech names are set in mono because that is what mono is
// reserved for here: code, paths, tech names, metric values and
// small labels. Nothing is a pill badge.
// ============================================================
import { skills } from "../../data/resumeData";
import { DefinitionTable, MonoToken, SectionLabel } from "../docs";
import type { DefinitionRow } from "../docs";

const GROUPS: { title: string; items: string[] }[] = [
  { title: "Languages", items: skills.languages },
  { title: "Backend", items: skills.backend },
  { title: "Databases", items: skills.databases },
  { title: "Cloud & DevOps", items: skills.cloudDevOps },
  { title: "System design", items: skills.systemDesign },
  { title: "Frontend", items: skills.frontend },
  { title: "Tooling & AI", items: skills.aiTools },
  { title: "Fundamentals", items: skills.coreConcepts },
];

export default function Skills() {
  const rows: DefinitionRow[] = GROUPS.map((group) => ({
    term: group.title,
    definition: (
      <ul className="flex flex-wrap gap-2">
        {group.items.map((item) => (
          <li key={item}>
            <MonoToken>{item}</MonoToken>
          </li>
        ))}
      </ul>
    ),
  }));

  const total = GROUPS.reduce((n, g) => n + g.items.length, 0);

  return (
    <section id="skills" className="section">
      <SectionLabel>02 / Tech stack</SectionLabel>
      <h2 className="mt-4 text-24">Tech stack</h2>

      <p className="prose mt-6 text-16">
        Everything listed here has shipped in a project or at work.{" "}
        <span className="tnum text-ink-muted">{total}</span>{" "}
        <span className="text-ink-muted">entries across eight categories.</span>
      </p>

      <DefinitionTable className="mt-12" rows={rows} />
    </section>
  );
}
