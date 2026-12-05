// ============================================================
// Footer — the colophon. Three columns: identity, quick links,
// connect, closed with a printed rule.
// ============================================================
import { FiGithub, FiLinkedin, FiMail, FiCode, FiArrowUp } from "react-icons/fi";
import { Link } from "react-scroll";
import { personalInfo } from "../../data/resumeData";
import { Halftone, Misregister, SpotIllustration } from "../ink";
import { tilt } from "../../lib/press";

const QUICK_LINKS = [
  { label: "about", to: "about" },
  { label: "experience", to: "experience" },
  { label: "tech", to: "skills" },
  { label: "projects", to: "projects" },
  { label: "contact", to: "contact" },
];

const CONNECT = [
  { href: `mailto:${personalInfo.email}`, icon: FiMail, label: "Email" },
  { href: personalInfo.github, icon: FiGithub, label: "GitHub" },
  { href: personalInfo.linkedin, icon: FiLinkedin, label: "LinkedIn" },
  { href: personalInfo.leetcode, icon: FiCode, label: "LeetCode" },
];

const TITLES = [
  "Backend Engineer",
  "Python & Django Developer",
  "AI & Systems Enthusiast",
];

export default function Footer() {
  return (
    <footer className="plate-group px-6 pb-14 pt-12 sm:px-10 lg:px-20 xl:px-28">
      <Halftone
        ink={2}
        pitch="coarse"
        className="hidden sm:block right-[6%] bottom-[-14%] h-48 w-48 rounded-blob-b"
      />

      {/* The rule that closes the book. */}
      <div className="rule-ink" aria-hidden="true" />

      <div className="above-plate mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {/* Identity */}
        <div>
          <p className="font-display text-2xl font-bold text-strong">
            <Misregister seed="footer-name" ink={1}>
              {personalInfo.name}
            </Misregister>
          </p>
          <ul className="mt-4 space-y-1.5">
            {TITLES.map((title) => (
              <li key={title} className="text-sm text-soft">
                {title}
              </li>
            ))}
          </ul>
          <SpotIllustration name="cloud" className="mt-6 h-16 w-16" />
        </div>

        {/* Quick links */}
        <div>
          <p className="label-cap">Quick Links</p>
          <ul className="mt-4 space-y-2.5">
            {QUICK_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  smooth
                  duration={500}
                  offset={-64}
                  className="inline-block cursor-pointer font-semibold text-accent underline decoration-2 underline-offset-4"
                  style={{ transform: `rotate(${tilt(`f-${link.to}`, 0.8)}deg)` }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Connect */}
        <div>
          <p className="label-cap">Connect</p>
          <ul className="mt-4 space-y-2.5">
            {CONNECT.map(({ href, icon: ConnectIcon, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-accent underline decoration-2 underline-offset-4"
                  style={{ transform: `rotate(${tilt(`c-${label}`, 0.8)}deg)` }}
                >
                  <ConnectIcon className="h-4 w-4" aria-hidden="true" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="above-plate mt-12">
        <div className="rule-dots" aria-hidden="true" />
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="label-cap">
            &copy; {new Date().getFullYear()} &middot; printed in three inks
          </p>
          <Link
            to="hero"
            smooth
            duration={500}
            className="group inline-flex cursor-pointer items-center gap-2 font-semibold text-accent underline decoration-2 underline-offset-4"
          >
            Back to top
            <FiArrowUp
              className="h-4 w-4 transition-transform group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </footer>
  );
}
