// ============================================================
// Overview: the document's opening, not a hero.
//
// No gradient text, no 44px-800-weight name, no animated
// anything. It opens the way a docs page opens: a label, the
// title, a one-paragraph abstract at a capped measure, then the
// summary figures and the links.
//
// The <h1> is here and only here. Every section below is an h2.
// ============================================================
import { FiArrowUpRight, FiDownload, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { personalInfo, stats } from "../../data/resumeData";
import Button from "../ui/Button";
import { MetricStrip, SectionLabel } from "../docs";
import type { Metric } from "../docs";

const LINKS = [
  { href: personalInfo.github, icon: FiGithub, label: "GitHub" },
  { href: personalInfo.linkedin, icon: FiLinkedin, label: "LinkedIn" },
  { href: personalInfo.leetcode, icon: FiArrowUpRight, label: "LeetCode" },
  { href: `mailto:${personalInfo.email}`, icon: FiMail, label: "Email" },
];

// Transcribed from `stats` in resumeData.ts. These are supplied
// values, not derived or estimated here. The label is reworded to
// 12px-uppercase form; the number is passed through untouched.
const SUMMARY: Metric[] = stats.map((stat) => ({
  value: stat.value,
  label: stat.label,
  source: `resumeData.ts → stats: "${stat.label}: ${stat.value}"`,
}));

export default function Hero() {
  return (
    <section id="overview" className="section">
      <SectionLabel>{personalInfo.location}</SectionLabel>

      <h1 className="mt-4 text-32 sm:text-44">{personalInfo.name}</h1>

      <p className="mt-3 text-20 font-normal text-ink-secondary">
        {personalInfo.headline}
      </p>

      {/* The abstract. Capped at 68ch. The measure is the point. */}
      <p className="prose mt-8 text-16">
        I'm a backend developer working in Python and Django. I've cut trade
        execution latency 15%, moved ETL throughput up 30%, and built pipelines
        over 10,000+ company datasets. Open to SDE and backend roles.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button href={personalInfo.resumeUrl} download variant="primary">
          <FiDownload className="h-4 w-4" aria-hidden="true" />
          Resume
        </Button>
        {LINKS.map(({ href, icon: Icon, label }) => (
          <Button
            key={label}
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            {label}
          </Button>
        ))}
      </div>

      {/* Summary figures. Every value is supplied in resumeData.ts;
          MetricStrip drops any that is empty rather than filling a
          gap with a placeholder. */}
      <MetricStrip
        className="mt-12"
        label="Summary figures"
        metrics={SUMMARY}
      />
    </section>
  );
}
