// ============================================================
// ScrollProgress — a band of ink laid across the top of the sheet.
// Flat ink, no gradient, and tall enough (5px) to read as a
// printed rule rather than a browser chrome affordance.
//
// Set in op-13 (pink x yellow) rather than bare pink: this bar
// conveys state, so it is a meaningful graphic and owes 3:1.
// Pink on cream is 2.98:1 — it misses, op-13 clears at 3.33:1.
// ============================================================
import { useScrollProgress } from "../../hooks/useScrollProgress";

export default function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div
      className="fixed inset-x-0 top-0 z-[60] h-[5px] origin-left bg-op13"
      style={{ transform: `scaleX(${progress / 100})` }}
      aria-hidden="true"
    />
  );
}
