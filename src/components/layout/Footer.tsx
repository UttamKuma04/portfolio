// ============================================================
// Footer: a colophon. One hairline, one line of metadata.
// The sidebar already carries navigation, so repeating the
// section list here would be a duplicate control.
// ============================================================
import { personalInfo } from "../../data/resumeData";

const LINKS = [
  { href: personalInfo.github, label: "GitHub" },
  { href: personalInfo.linkedin, label: "LinkedIn" },
  { href: personalInfo.leetcode, label: "LeetCode" },
  { href: `mailto:${personalInfo.email}`, label: "Email" },
];

export default function Footer() {
  return (
    <footer className="content border-t py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="section-label">
          &copy; <span className="tnum">{new Date().getFullYear()}</span>{" "}
          {personalInfo.name}
        </p>
        <ul className="flex flex-wrap items-center gap-6">
          {LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="text-14"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
