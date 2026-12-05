// ============================================================
// SidebarNav: the docs table of contents.
//
// Sticky left rail on desktop, sticky top bar on mobile. The
// active item tracks scroll position, which is the one piece of
// "motion" the brief allows, because it is reporting state
// rather than decorating.
//
// Active tracking uses react-scroll's `spy` (already a
// dependency) rather than a hand-rolled IntersectionObserver , 
// it handles the awkward cases, like the last section being too
// short to ever reach the top of the viewport.
//
// prefers-reduced-motion: react-scroll animates scrolling in
// JavaScript, so the CSS `scroll-behavior: auto` override in
// index.css does NOT reach it. The duration is therefore set to
// 0 from a media-query listener here, otherwise the one thing on
// the site that moves would be the one thing that ignores the
// preference.
// ============================================================
import { useEffect, useState } from "react";
import { Link } from "react-scroll";
import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import { useTheme } from "../../context/ThemeContext";
import { personalInfo } from "../../data/resumeData";
import { NAV_SECTIONS, SCROLL_OFFSET } from "./navSections";

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}

function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="btn !px-3"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
    >
      {isDark ? (
        <FiSun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <FiMoon className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}

export default function SidebarNav() {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const duration = reduced ? 0 : 220;

  const items = NAV_SECTIONS.map((section) => (
    <li key={section.id}>
      <Link
        to={section.id}
        spy
        smooth={!reduced}
        duration={duration}
        offset={SCROLL_OFFSET}
        hashSpy={false}
        className="nav-item"
        activeClass="nav-item-active"
        onClick={() => setOpen(false)}
      >
        {section.label}
      </Link>
    </li>
  ));

  return (
    <>
      {/* ── desktop: sticky left rail ── */}
      <aside className="sidebar hidden lg:block">
        <nav aria-label="Sections">
          <Link
            to="overview"
            smooth={!reduced}
            duration={duration}
            offset={SCROLL_OFFSET}
            className="block cursor-pointer"
          >
            <span className="block text-16 font-semi tracking-tight text-ink-strong">
              {personalInfo.name}
            </span>
            <span className="section-label mt-1">Backend engineer</span>
          </Link>

          <ul className="mt-8 -ml-3 space-y-px">{items}</ul>
        </nav>

        <div className="mt-8 border-t pt-6">
          <ThemeToggle />
        </div>
      </aside>

      {/* ── mobile: sticky top bar ── */}
      <div className="topbar lg:hidden">
        <div className="flex h-topbar items-center justify-between px-4">
          <Link
            to="overview"
            smooth={!reduced}
            duration={duration}
            offset={SCROLL_OFFSET}
            className="cursor-pointer text-14 font-semi tracking-tight text-ink-strong"
          >
            {personalInfo.name}
          </Link>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="btn !px-3"
              aria-expanded={open}
              aria-controls="mobile-sections"
              aria-label="Sections"
            >
              {open ? (
                <FiX className="h-4 w-4" aria-hidden="true" />
              ) : (
                <FiMenu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Conditionally rendered rather than animated open: there is
            no height transition anywhere on this site. */}
        {open && (
          <nav
            id="mobile-sections"
            aria-label="Sections"
            className="border-t bg-surface px-4 py-3"
          >
            <ul className="-ml-3 space-y-px">{items}</ul>
          </nav>
        )}
      </div>
    </>
  );
}
