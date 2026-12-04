// ============================================================
// ScrollProgress — ink rule pinned to the top of the page.
// ============================================================
import { useScrollProgress } from "../../hooks/useScrollProgress";

export default function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div
      className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-primary dark:bg-primary-light"
      style={{ transform: `scaleX(${progress / 100})` }}
      aria-hidden="true"
    />
  );
}
