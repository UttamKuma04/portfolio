// ============================================================
// DefinitionTable: mono category label left, items right.
//
// A real <dl>, not a grid of divs. That matters twice over: it
// is the correct semantics for term/definition pairs, and it is
// what lets the layout reflow to stacked label-above-value pairs
// below 640px without any duplicated markup. The CSS just drops
// the two-column grid and the <dt>/<dd> order already reads
// correctly top to bottom.
// ============================================================
import type { ReactNode } from "react";

export interface DefinitionRow {
  /** The category. Set in 12px mono uppercase. */
  term: string;
  /** The definition. Anything, prose, mono tokens, a list. */
  definition: ReactNode;
}

interface DefinitionTableProps {
  rows: DefinitionRow[];
  className?: string;
}

export default function DefinitionTable({
  rows,
  className = "",
}: DefinitionTableProps) {
  return (
    <dl className={`deflist ${className}`}>
      {rows.map((row) => (
        <div key={row.term}>
          <dt>{row.term}</dt>
          <dd>{row.definition}</dd>
        </div>
      ))}
    </dl>
  );
}
