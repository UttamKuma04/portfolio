// ============================================================
// Highlights: a definition table grouped by category.
//
// No metric strip here even though two of these lines contain
// numbers (15%, 30%): those are the same figures already
// reported in the Experience table, and repeating them as
// instrument tiles would inflate three measurements into six.
// They stay in prose, where they read as claims with context.
// ============================================================
import { achievements } from "../../data/resumeData";
import { DefinitionTable, SectionLabel } from "../docs";
import type { DefinitionRow } from "../docs";

export default function Achievements() {
  // Group by category, preserving first-seen category order.
  const order: string[] = [];
  const grouped = new Map<string, typeof achievements>();
  for (const item of achievements) {
    if (!grouped.has(item.category)) {
      grouped.set(item.category, []);
      order.push(item.category);
    }
    grouped.get(item.category)!.push(item);
  }

  const rows: DefinitionRow[] = order.map((category) => ({
    term: category,
    definition: (
      <ul className="space-y-4">
        {grouped.get(category)!.map((item) => (
          <li key={item.title}>
            <p className="text-16 text-ink-strong">{item.title}</p>
            <p className="prose mt-1 text-14 text-ink-secondary">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    ),
  }));

  return (
    <section id="achievements" className="section">
      <SectionLabel>06 / Highlights</SectionLabel>
      <h2 className="mt-4 text-24">Highlights</h2>

      <p className="prose mt-6 text-16">
        What changed because of the work at both jobs, plus the projects that
        taught me the most.
      </p>

      <DefinitionTable className="mt-12" rows={rows} />
    </section>
  );
}
