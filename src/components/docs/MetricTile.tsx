// ============================================================
// MetricTile / MetricStrip: mono value over a 12px label.
//
// ┌─ THE RULE THIS COMPONENT ENFORCES ──────────────────────┐
// │ A metric is rendered ONLY if a real, supplied number     │
// │ exists. No placeholders, no rounded-up guesses, no       │
// │ "~99.9%" because it sounds like an uptime figure.        │
// │                                                          │
// │ Fabricated dashboard numbers are the worst failure mode  │
// │ for this aesthetic: the instrument-panel detail is the   │
// │ thing that makes the page read as credible engineering,  │
// │ so a single invented figure discredits every real one    │
// │ next to it.                                              │
// │                                                          │
// │ The guard is in code, not in a comment: a tile with a    │
// │ null/empty value returns null, and a strip with no valid │
// │ tiles renders nothing at all. No empty frame, no        │
// │ "N/A" placeholders, no reserved gap.                     │
// └──────────────────────────────────────────────────────────┘
//
// Every metric also carries a `source`: the sentence in
// resumeData.ts the number came from. It is not rendered; it
// exists so that the next person to touch this can confirm a
// figure is real without going and asking.
// ============================================================
import type { ReactNode } from "react";

export interface Metric {
  /** The figure, exactly as supplied. Null/empty renders nothing. */
  value: string | null | undefined;
  /** 12px uppercase caption, e.g. "EXEC LATENCY". */
  label: string;
  /**
   * Where the number comes from, for review. Not rendered.
   * If you cannot fill this in, you do not have a real metric.
   */
  source?: string;
}

function hasRealValue(m: Metric): boolean {
  return typeof m.value === "string" && m.value.trim().length > 0;
}

interface MetricTileProps {
  metric: Metric;
}

export function MetricTile({ metric }: MetricTileProps) {
  // The guard. An absent number produces no tile.
  if (!hasRealValue(metric)) return null;

  return (
    <div className="metric-tile">
      {/* tabular-nums so values align down a column of tiles. */}
      <span className="metric-value tnum">{metric.value}</span>
      <span className="metric-label">{metric.label}</span>
    </div>
  );
}

interface MetricStripProps {
  metrics: Metric[];
  /** Accessible name for the group, e.g. "CreditXchange.AI results". */
  label: string;
  className?: string;
  children?: ReactNode;
}

/**
 * A 2 to 4 tile strip. Two columns at 375px, up to four from 640px.
 * Renders nothing if no metric in the set has a real value.
 */
export default function MetricStrip({
  metrics,
  label,
  className = "",
}: MetricStripProps) {
  const real = metrics.filter(hasRealValue);
  if (real.length === 0) return null;

  return (
    <div
      role="group"
      aria-label={label}
      className={`metric-strip ${className}`}
      style={{ ["--metric-cols" as string]: Math.min(real.length, 4) }}
    >
      {real.map((m) => (
        <MetricTile key={m.label} metric={m} />
      ))}
    </div>
  );
}
