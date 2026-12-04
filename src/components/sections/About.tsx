// ============================================================
// About — summary and education in pressable cards.
// ============================================================
import { FiMail, FiMapPin, FiPhone, FiGithub, FiTarget } from "react-icons/fi";
import { HiOutlineAcademicCap } from "react-icons/hi2";
import { personalInfo, education } from "../../data/resumeData";
import SectionHeader from "../ui/SectionHeader";
import Reveal from "../ui/Reveal";
import Badge from "../ui/Badge";

const DETAILS = [
  {
    icon: FiMapPin,
    label: "location",
    value: personalInfo.location,
    href: undefined,
  },
  {
    icon: FiMail,
    label: "email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: FiPhone,
    label: "phone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone.replace(/\s/g, "")}`,
  },
  {
    icon: FiGithub,
    label: "github",
    value: "github.com/UttamKuma04",
    href: personalInfo.github,
  },
];

const EDU_TAGS = ["Computer Science", "IoT", "B.Tech"];

export default function About() {
  return (
    <section id="about" className="section">
      <SectionHeader
        title="About"
        subtitle="Backend systems, built to hold up in production."
      />

      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
        <Reveal className="space-y-6">
          <div className="card-minimal p-6">
            <h3 className="mb-4 flex items-center gap-2 font-mono text-lg text-ink dark:text-white">
              <FiTarget className="h-4 w-4" />
              Summary
            </h3>
            <p className="font-mono text-sm leading-relaxed text-ink/85 dark:text-white/85">
              {personalInfo.summary}
            </p>
          </div>

          <div className="card-minimal p-6">
            <h3 className="mb-4 font-mono text-lg text-ink dark:text-white">
              What I am looking for
            </h3>
            <p className="font-mono text-sm leading-relaxed text-ink/85 dark:text-white/85">
              SDE and backend engineering roles where deep Python expertise
              meets system design &mdash; high-throughput API systems,
              AI-integrated pipelines and production-grade infrastructure with
              measurable impact.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="space-y-6">
          {education.map((edu) => (
            <div key={edu.institution} className="card-minimal p-6">
              <h3 className="mb-4 flex items-center gap-2 font-mono text-lg text-ink dark:text-white">
                <HiOutlineAcademicCap className="h-5 w-5" />
                Education
              </h3>
              <div className="flex items-start justify-between gap-3">
                <p className="font-mono text-base leading-snug text-ink dark:text-white">
                  {edu.institution}
                </p>
                <span className="shrink-0 font-mono text-xs text-ink/70 dark:text-white/70">
                  {edu.period}
                </span>
              </div>
              <p className="mt-3 font-mono text-sm text-ink/85 dark:text-white/85">
                {edu.degree}
              </p>
              <p className="mt-1 font-mono text-xs text-ink/65 dark:text-white/65">
                {edu.location}
              </p>
              <div className="mt-5 flex flex-wrap gap-1.5 border-t-2 border-ink/20 pt-5 dark:border-white/20">
                {EDU_TAGS.map((tag) => (
                  <Badge key={tag} label={tag} size="sm" />
                ))}
              </div>
            </div>
          ))}

          <div className="card-minimal divide-y-2 divide-ink/15 dark:divide-white/15">
            {DETAILS.map(({ icon: DetailIcon, label, value, href }) => (
              <div
                key={label}
                className="flex items-start gap-3 px-5 py-3.5 sm:items-center sm:px-6"
              >
                <DetailIcon className="mt-0.5 h-4 w-4 shrink-0 text-ink/70 dark:text-white/70 sm:mt-0" />
                {/* A fixed label column leaves ~104px for the value at 320px,
                    which is narrower than the email. Stack on phones. */}
                <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-ink/60 dark:text-white/60 sm:w-20 sm:shrink-0">
                  {label}
                </span>
                <span className="min-w-0 break-all font-mono text-xs text-ink dark:text-white">
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
