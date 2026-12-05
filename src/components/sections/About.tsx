// ============================================================
// About — two hand-cut shapes and a details list.
//
// The summary shape gets the widest measure on the page, capped at
// 68ch, because it is the only long-form reading on the site. The
// details list is set as printed rows separated by halftone rules
// rather than by hairline borders.
// ============================================================
import { FiMail, FiMapPin, FiPhone, FiGithub } from "react-icons/fi";
import { personalInfo, education } from "../../data/resumeData";
import SectionHeader from "../ui/SectionHeader";
import Badge from "../ui/Badge";
import { Halftone, InkReveal, InkShape, SpotIllustration } from "../ink";

const DETAILS = [
  { icon: FiMapPin, label: "location", value: personalInfo.location, href: undefined },
  { icon: FiMail, label: "email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  {
    icon: FiPhone,
    label: "phone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone.replace(/\s/g, "")}`,
  },
  { icon: FiGithub, label: "github", value: "github.com/UttamKuma04", href: personalInfo.github },
];

const EDU_TAGS = ["Computer Science", "IoT", "B.Tech"];

export default function About() {
  return (
    <section id="about" className="section plate-group">
      {/* A yellow screen running off the left edge, crossing under
          the summary shape so the two inks overprint along the seam. */}
      <Halftone
        ink={3}
        pitch="coarse"
        className="hidden sm:block right-[-10%] top-[12%] h-72 w-72 rounded-blob-b"
      />

      <div className="above-plate">
        <SectionHeader
          kicker="chapter one"
          title="About"
          subtitle="Backend systems, built to hold up in production."
          spot="stack"
        />

        <div className="grid gap-7 lg:grid-cols-2">
          <div className="space-y-7">
            <InkReveal layer={0}>
              <InkShape seed="summary" ink={3} edgeInk={2} interactive className="p-7">
                <h3 className="mb-4 flex items-center gap-3 text-2xl">
                  <SpotIllustration name="server" className="h-9 w-9" />
                  Summary
                </h3>
                <p className="copy">{personalInfo.summary}</p>
              </InkShape>
            </InkReveal>

            <InkReveal layer={1}>
              <InkShape seed="looking-for" ink={1} edgeInk={2} interactive className="p-7">
                <h3 className="mb-4 text-2xl">What I am looking for</h3>
                <p className="copy">
                  SDE and backend engineering roles where deep Python expertise
                  meets system design &mdash; high-throughput API systems,
                  AI-integrated pipelines and production-grade infrastructure
                  with measurable impact.
                </p>
              </InkShape>
            </InkReveal>
          </div>

          <div className="space-y-7">
            {education.map((edu, i) => (
              <InkReveal key={edu.institution} layer={1}>
                <InkShape seed={edu.institution} ink={2} edgeInk={1} interactive className="p-7">
                  <h3 className="mb-5 flex items-center gap-3 text-2xl">
                    <SpotIllustration name="page" className="h-9 w-9" />
                    Education
                  </h3>
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-display text-xl font-semibold leading-snug text-strong">
                      {edu.institution}
                    </p>
                    <span className="label-cap shrink-0 pt-1">{edu.period}</span>
                  </div>
                  <p className="mt-3 text-body">{edu.degree}</p>
                  <p className="mt-1 text-sm text-soft">{edu.location}</p>

                  <div className="rule-dots mt-6" aria-hidden="true" />
                  <div className="mt-5 flex flex-wrap gap-2">
                    {EDU_TAGS.map((tag) => (
                      <Badge key={`${i}-${tag}`} label={tag} size="sm" />
                    ))}
                  </div>
                </InkShape>
              </InkReveal>
            ))}

            <InkReveal layer={2}>
              <InkShape seed="details" ink={3} pitch="fine" edgeInk={2} className="px-6 py-3">
                <ul>
                  {DETAILS.map(({ icon: DetailIcon, label, value, href }, i) => (
                    <li key={label}>
                      {i > 0 && <div className="rule-dots my-1" aria-hidden="true" />}
                      <div className="flex items-start gap-3 py-3 sm:items-center">
                        <DetailIcon
                          className="mt-1 h-4 w-4 shrink-0 text-ink2 sm:mt-0"
                          aria-hidden="true"
                        />
                        {/* A fixed label column leaves ~104px for the
                            value at 320px, narrower than the email.
                            Stack on phones. */}
                        <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-4">
                          <span className="label-cap sm:w-20 sm:shrink-0">{label}</span>
                          <span className="min-w-0 break-all text-sm text-strong">
                            {href ? (
                              <a
                                href={href}
                                target={href.startsWith("http") ? "_blank" : undefined}
                                rel="noopener noreferrer"
                                className="text-accent underline decoration-2 underline-offset-4"
                              >
                                {value}
                              </a>
                            ) : (
                              value
                            )}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </InkShape>
            </InkReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
