// ============================================================
// Navbar — fixed and fully transparent over the hero, then
// picks up a page-coloured fill and a bottom rule once scrolled.
// ============================================================
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-scroll";
import { FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi";
import { useTheme } from "../../context/ThemeContext";

const NAV_LINKS = [
  { label: "about", to: "about" },
  { label: "experience", to: "experience" },
  { label: "tech", to: "skills" },
  { label: "projects", to: "projects" },
  { label: "credentials", to: "certifications" },
  { label: "contact", to: "contact" },
];

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-50 border-b-2 transition-colors duration-300 ${
        scrolled
          ? "border-ink bg-page/95 backdrop-blur"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="flex h-16 items-center justify-between px-6 sm:px-8 lg:px-16 xl:px-24">
        <Link
          to="hero"
          smooth
          duration={500}
          className="cursor-pointer font-mono text-base text-secondary dark:text-white"
        >
          uttam<span className="text-primary dark:text-primary-light">.dev</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                smooth
                duration={500}
                offset={-64}
                spy
                activeClass="!text-primary dark:!text-primary-light"
                className="cursor-pointer rounded-md px-3 py-2 font-mono text-sm text-secondary-light transition-colors hover:text-primary dark:text-white/80 dark:hover:text-primary-light"
              >
                [{link.label}]
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-md border-2 border-ink bg-page text-secondary transition-colors hover:bg-sky dark:text-white"
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
          >
            {isDark ? <FiSun className="h-4 w-4" /> : <FiMoon className="h-4 w-4" />}
          </button>

          <button
            className="flex h-9 w-9 items-center justify-center rounded-md border-2 border-ink bg-page text-secondary transition-colors hover:bg-sky dark:text-white md:hidden"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <FiX className="h-4 w-4" /> : <FiMenu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t-2 border-ink bg-page md:hidden"
          >
            <ul className="px-6 py-3">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    smooth
                    duration={500}
                    offset={-64}
                    onClick={() => setMobileOpen(false)}
                    className="block cursor-pointer py-3 font-mono text-sm text-secondary-light dark:text-white/80"
                  >
                    [{link.label}]
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
