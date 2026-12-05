// ============================================================
// BackToTop — a small stamped plate in the corner.
//
// The entrance stays on an outer wrapper and the register nudge on
// the inner button, so the two transforms never fight: a single
// element carrying both would have framer-motion's inline
// transform overwrite the CSS hover offset on every frame.
// ============================================================
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUp } from "react-icons/fi";
import { useScrollToTop } from "../../hooks/useScrollToTop";

export default function BackToTop() {
  const { visible, scrollToTop } = useScrollToTop();

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.12 }}
          className="fixed bottom-6 right-6 z-50"
        >
          <button
            type="button"
            onClick={scrollToTop}
            className="press-btn press-btn-ink"
            aria-label="Back to top"
          >
            <span aria-hidden="true" className="press-btn__fill" />
            <span className="press-btn__label !px-3.5 !py-3.5">
              <FiArrowUp className="h-4 w-4" />
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
