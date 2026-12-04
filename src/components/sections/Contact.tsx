// ============================================================
// Contact — mono-brutalist form controls.
// Posts to a Lambda Function URL which sends via SES, so a message
// actually reaches the inbox. The previous mailto: handoff only
// opened a draft in the visitor's mail client — anyone without one
// configured (Gmail-in-browser, many phones) was silently dropped.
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

type Status = "idle" | "sending" | "sent" | "error";

// Public Lambda Function URL -> SES. Public by necessity: a browser
// form has to be able to call it. Abuse protection lives inside the
// Lambda (honeypot, length caps, per-IP rate limit), not in trying to
// keep this address secret.
const CONTACT_ENDPOINT =
  "https://tqvpio4p36oyc7ltgixwfhiz2a0selhz.lambda-url.ap-south-1.on.aws/";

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
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  // Honeypot. Hidden from people, commonly auto-filled by bots; the
  // Lambda silently discards any submission that fills it in.
  const [company, setCompany] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status !== "sending") {
      setStatus("idle");
      setError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;

    setStatus("sending");
    setError("");

    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...form, company }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setForm(EMPTY);
      setStatus("sent");
    } catch {
      // Offline, DNS failure, or the request was blocked.
      setError("Could not reach the server. Please email me directly.");
      setStatus("error");
    }
  };

  const statusTone =
    status === "error"
      ? "text-red-500 dark:text-red-400"
      : status === "sent"
        ? "text-green-600 dark:text-green-400"
        : "text-secondary-light dark:text-white/70";

  const statusText =
    status === "sent"
      ? "Message sent. I usually reply within a day."
      : status === "error"
        ? error
        : status === "sending"
          ? "Sending..."
          : "Goes straight to my inbox.";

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
                {/* A fixed label column leaves ~104px for the value at
                    320px, narrower than the email. Stack on phones. */}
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
          <form onSubmit={handleSubmit} className="card-flat relative p-6">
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
                  maxLength={120}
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
                  maxLength={254}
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
                maxLength={160}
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
                maxLength={5000}
                className={`${fieldClass} resize-y`}
              />
            </div>

            {/* Honeypot: positioned off-screen rather than display:none,
                which some bots detect. Never announced, never tabbable. */}
            <div
              aria-hidden="true"
              className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
            >
              <label htmlFor="company">Company (leave blank)</label>
              <input
                id="company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t-2 border-ink/20 pt-6 dark:border-white/20">
              <Button
                type="submit"
                variant="solid"
                disabled={status === "sending"}
              >
                <FiMail className="h-4 w-4" />
                {status === "sending" ? "Sending..." : "Send Message"}
              </Button>
              <p aria-live="polite" className={`font-mono text-xs ${statusTone}`}>
                {statusText}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
