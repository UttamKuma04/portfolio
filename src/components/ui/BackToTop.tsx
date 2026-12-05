// ============================================================
// BackToTop: a hairline button, bottom right, mobile only.
//
// Hidden on desktop: the sticky sidebar already puts every
// section one click away, so on a wide viewport this would be a
// control that duplicates an existing one. On mobile the nav is
// collapsed behind a toggle, so it earns its place.
//
// No entrance animation. It is simply present once you are far
// enough down the page.
// ============================================================
import { FiArrowUp } from "react-icons/fi";
import { useScrollToTop } from "../../hooks/useScrollToTop";

export default function BackToTop() {
  const { visible, scrollToTop } = useScrollToTop();

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className="btn fixed bottom-4 right-4 z-40 !px-3 lg:hidden"
      aria-label="Back to top"
    >
      <FiArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
