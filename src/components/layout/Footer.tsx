// ============================================================
// Footer — three columns: identity, quick links, connect.
// ============================================================
import { FiGithub, FiLinkedin, FiMail, FiCode, FiArrowUp } from "react-icons/fi";
import { Link } from "react-scroll";
import { personalInfo } from "../../data/resumeData";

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
    <footer className="border-t-2 border-ink px-6 py-12 sm:px-8 lg:px-16 xl:px-24">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {/* Identity */}
        <div>
          <p className="font-mono text-lg text-secondary dark:text-white">
            {personalInfo.name}
          </p>
          <ul className="mt-3 space-y-1">
            {TITLES.map((title) => (
              <li
                key={title}
                className="font-mono text-xs text-secondary-light dark:text-white/70"
              >
                {title}
              </li>
            ))}
          </ul>
        </div>

        {/* Quick links */}
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-secondary-light dark:text-white/60">
            Quick Links
          </p>
          <ul className="mt-3 space-y-2">
            {QUICK_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  smooth
                  duration={500}
                  offset={-64}
                  className="cursor-pointer font-mono text-xs text-secondary dark:text-white/85 hover:text-primary dark:hover:text-primary-light"
                >
                  [{link.label}]
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Connect */}
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-secondary-light dark:text-white/60">
            Connect
          </p>
          <ul className="mt-3 space-y-2">
            {CONNECT.map(({ href, icon: ConnectIcon, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs text-secondary dark:text-white/85 hover:text-primary dark:hover:text-primary-light"
                >
                  <ConnectIcon className="h-3.5 w-3.5" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t-2 border-ink/20 pt-6 dark:border-white/20">
        <p className="font-mono text-xs text-secondary-light dark:text-white/60">
          &copy; {new Date().getFullYear()} All rights reserved
        </p>
        <Link
          to="hero"
          smooth
          duration={500}
          className="group inline-flex cursor-pointer items-center gap-2 font-mono text-xs text-secondary dark:text-white/85 hover:text-primary dark:hover:text-primary-light"
        >
          Back to top
          <FiArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </footer>
  );
}
