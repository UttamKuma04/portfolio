// ============================================================
// BackToTop — ink-bordered square with the hard-shadow press.
//
// The entrance animation lives on an outer wrapper and the press
// on the inner button, so framer-motion's inline `transform`
// never competes with the CSS hover/active transform.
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
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-6 right-6 z-50"
        >
          <button
            type="button"
            onClick={scrollToTop}
            className="btn-float"
            aria-label="Back to top"
          >
            <FiArrowUp className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
