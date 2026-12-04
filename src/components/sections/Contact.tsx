// ============================================================
// Contact — mono-brutalist form controls.
// Submit hands a pre-filled draft to the visitor's mail client
// rather than faking a send.
// ============================================================
import { useState } from "react";
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiArrowUpRight,
} from "react-icons/fi";
import { personalInfo } from "../../data/resumeData";
import SectionHeader from "../ui/SectionHeader";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMPTY: FormData = { name: "", email: "", subject: "", message: "" };

const CHANNELS = [
  {
    icon: FiMail,
    label: "email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: FiGithub,
    label: "github",
    value: "github.com/UttamKuma04",
    href: personalInfo.github,
  },
  {
    icon: FiLinkedin,
    label: "linkedin",
    value: "linkedin.com/in/uttam-kumar",
    href: personalInfo.linkedin,
  },
  {
    icon: FiMapPin,
    label: "based in",
    value: personalInfo.location,
    href: undefined,
  },
];

const fieldClass =
  "w-full rounded-lg border-2 border-ink bg-page px-3 py-2.5 font-mono text-sm text-secondary placeholder:text-secondary-light/60 focus:outline-none focus:ring-2 focus:ring-primary dark:text-white dark:placeholder:text-white/40";

const labelClass =
  "mb-1.5 block font-mono text-xs uppercase tracking-wider text-ink/70 dark:text-white/70";

export default function Contact() {
  const [form, setForm] = useState<FormData>(EMPTY);
  const [handedOff, setHandedOff] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setHandedOff(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const body = [form.message, "", "--", form.name, form.email].join("\n");

    const href =
      `mailto:${personalInfo.email}` +
      `?subject=${encodeURIComponent(form.subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = href;
    setHandedOff(true);
  };

  return (
    <section id="contact" className="section">
      <SectionHeader
        title="Contact"
        subtitle="Open to full-time SDE and backend engineering roles. I reply within a day."
      />

      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="card-minimal divide-y-2 divide-ink/15 dark:divide-white/15">
            {CHANNELS.map(({ icon: ChannelIcon, label, value, href }) => (
              <div
                key={label}
                className="flex items-start gap-3 px-5 py-4 sm:items-center sm:px-6"
              >
                <ChannelIcon className="mt-0.5 h-4 w-4 shrink-0 text-ink/70 dark:text-white/70 sm:mt-0" />
                <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-ink/60 dark:text-white/60 sm:w-24 sm:shrink-0">
                  {label}
                </span>
                <span className="min-w-0 break-all font-mono text-xs text-ink dark:text-white">
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 hover:underline"
                    >
                      {value}
                      <FiArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                    </a>
                  ) : (
                    value
                  )}
                </span>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 font-mono text-xs leading-relaxed text-secondary-light dark:text-white/70">
            Prefer to skip the form? Mail me directly at{" "}
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-primary underline underline-offset-4 dark:text-primary-light"
            >
              {personalInfo.email}
            </a>
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit} className="card-flat p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelClass}>
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Jane Cooper"
                  required
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="jane@company.com"
                  required
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="subject" className={labelClass}>
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="Backend role at Acme"
                required
                className={fieldClass}
              />
            </div>

            <div className="mt-4">
              <label htmlFor="message" className={labelClass}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={6}
                placeholder="A little about the role or project..."
                required
                className={`${fieldClass} resize-y`}
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t-2 border-ink/20 pt-6 dark:border-white/20">
              <Button type="submit" variant="solid">
                <FiMail className="h-4 w-4" />
                Send Message
              </Button>
              <p
                aria-live="polite"
                className="font-mono text-xs text-secondary-light dark:text-white/70"
              >
                {handedOff
                  ? "Draft opened in your mail client."
                  : "Opens a pre-filled draft in your mail app."}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
