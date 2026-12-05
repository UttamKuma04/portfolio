// ============================================================
// ScrollProgress: a 2px accent rule at the top of the viewport.
//
// Kept because it reports reading position, which is
// information. It is 2px of flat accent with no transition: the
// width is driven directly by scroll, so animating it would make
// it lag the thing it is measuring.
// ============================================================
import { useScrollProgress } from "../../hooks/useScrollProgress";

export default function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-px origin-left bg-accent"
      style={{ transform: `scaleX(${progress / 100})` }}
      aria-hidden="true"
    />
  );
}
