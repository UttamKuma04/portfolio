// ============================================================
// Navbar — a printed strip across the head of the sheet.
//
// Transparent over the hero, then the stock colour plus a halftone
// rule once scrolled. No backdrop blur: a blurred translucent bar
// is the one gesture that would read as glass rather than paper.
//
// The active link is marked by a flat ink plate underneath it, not
// by a colour change — the ink is the indicator, which is how a
// printed page would do it.
// ============================================================
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-scroll";
import { FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi";
import { useTheme } from "../../context/ThemeContext";
import { tilt } from "../../lib/press";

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
      className={`fixed left-0 right-0 top-0 z-50 ${
        scrolled ? "bg-stock" : "bg-transparent"
      }`}
    >
      <div className="flex h-16 items-center justify-between px-6 sm:px-8 lg:px-16 xl:px-24">
        <Link
          to="hero"
          smooth
          duration={500}
          className="cursor-pointer font-display text-xl font-bold text-strong"
        >
          uttam
          {/* The dot-dev is set in a single ink, as a printed mark. */}
          <span className="text-ink1">.dev</span>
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
                activeClass="nav-link-on"
                className="nav-link"
                style={{ ["--chip-tilt" as string]: `${tilt(link.to, 1.2)}deg` }}
              >
                {/* Plate first, label above it — the ink marks the
                    current section instead of recolouring the word. */}
                <span aria-hidden="true" className="nav-link__plate" />
                <span className="relative">{link.label}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="press-btn"
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
          >
            <span aria-hidden="true" className="press-btn__fill" />
            <span className="press-btn__label !p-2.5">
              {isDark ? <FiSun className="h-4 w-4" /> : <FiMoon className="h-4 w-4" />}
            </span>
          </button>

          <button
            className="press-btn md:hidden"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
          >
            <span aria-hidden="true" className="press-btn__fill" />
            <span className="press-btn__label !p-2.5">
              {mobileOpen ? <FiX className="h-4 w-4" /> : <FiMenu className="h-4 w-4" />}
            </span>
          </button>
        </div>
      </div>

      {/* A printed rule, not a 1px border: a band of ink-2 dots. */}
      {scrolled && <div className="rule-dots" aria-hidden="true" />}

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden bg-stock md:hidden"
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
                    className="block cursor-pointer py-3 font-display text-lg font-semibold text-strong"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="rule-dots" aria-hidden="true" />
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
