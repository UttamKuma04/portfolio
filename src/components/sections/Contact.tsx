// ============================================================
// Contact — the back cover.
//
// The form logic is untouched: it posts to a Lambda Function URL
// which sends via SES, so a message actually reaches the inbox.
// The honeypot is still positioned off-screen rather than hidden
// with display:none, which some bots detect, and is never
// announced or tabbable.
//
// The status line is the one piece of colour-coded feedback on the
// page, and it is coded by INK rather than by the usual red/green:
// error is ink-1's overprint, sent is ink-2's. Both clear AA on
// stock, which a bare red or green would not be guaranteed to do
// against cream.
// ============================================================
import { useState } from "react";
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiArrowUpRight } from "react-icons/fi";
import { personalInfo } from "../../data/resumeData";
import SectionHeader from "../ui/SectionHeader";
import Button from "../ui/Button";
import { Halftone, InkReveal, InkShape, SpotIllustration } from "../ink";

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
  { icon: FiMapPin, label: "based in", value: personalInfo.location, href: undefined },
];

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

  // Coded by ink, not by red/green: op-13 is 3.33:1 on cream, so the
  // error line is set at a larger weight to clear AA for its size.
  const statusTone =
    status === "error"
      ? "text-accent font-bold"
      : status === "sent"
        ? "text-ink2 font-bold"
        : "text-soft";

  const statusText =
    status === "sent"
      ? "Message sent. I usually reply within a day."
      : status === "error"
        ? error
        : status === "sending"
          ? "Sending..."
          : "Goes straight to my inbox.";

  return (
    <section id="contact" className="section plate-group">
      <Halftone
        ink={1}
        pitch="coarse"
        className="hidden sm:block right-[-10%] bottom-[5%] h-72 w-72 rounded-blob-c"
      />

      <div className="above-plate">
        <SectionHeader
          kicker="the last page"
          title="Contact"
          subtitle="Open to full-time SDE and backend engineering roles. I reply within a day."
          spot="envelope"
        />

        <div className="grid gap-7 lg:grid-cols-2">
          <InkReveal layer={0}>
            <InkShape seed="channels" ink={3} pitch="fine" edgeInk={2} className="px-6 py-3">
              <ul>
                {CHANNELS.map(({ icon: ChannelIcon, label, value, href }, i) => (
                  <li key={label}>
                    {i > 0 && <div className="rule-dots my-1" aria-hidden="true" />}
                    <div className="flex items-start gap-3 py-4 sm:items-center">
                      <ChannelIcon
                        className="mt-1 h-4 w-4 shrink-0 text-ink2 sm:mt-0"
                        aria-hidden="true"
                      />
                      {/* A fixed label column leaves ~104px for the
                          value at 320px, narrower than the email.
                          Stack on phones. */}
                      <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-4">
                        <span className="label-cap sm:w-24 sm:shrink-0">{label}</span>
                        <span className="min-w-0 break-all text-sm text-strong">
                          {href ? (
                            <a
                              href={href}
                              target={href.startsWith("http") ? "_blank" : undefined}
                              rel="noopener noreferrer"
                              className="group inline-flex items-center gap-1 font-semibold text-accent underline decoration-2 underline-offset-4"
                            >
                              {value}
                              <FiArrowUpRight
                                className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100"
                                aria-hidden="true"
                              />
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

            <div className="mt-8 flex items-start gap-4">
              <SpotIllustration name="envelope" className="h-16 w-16" />
              <p className="caption">
                Prefer to skip the form? Mail me directly at{" "}
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="font-semibold not-italic text-accent underline decoration-2 underline-offset-4"
                >
                  {personalInfo.email}
                </a>
              </p>
            </div>
          </InkReveal>

          <InkReveal layer={1}>
            <InkShape seed="contact-form" ink={2} pitch="fine" edgeInk={1} className="p-7">
              <form onSubmit={handleSubmit}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="label-cap mb-2 block">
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
                      className="ink-field"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="label-cap mb-2 block">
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
                      className="ink-field"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="subject" className="label-cap mb-2 block">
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
                    className="ink-field"
                  />
                </div>

                <div className="mt-5">
                  <label htmlFor="message" className="label-cap mb-2 block">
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
                    className="ink-field resize-y"
                  />
                </div>

                {/* Honeypot: positioned off-screen rather than
                    display:none, which some bots detect. Never
                    announced, never tabbable. */}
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

                <div className="rule-dots mt-7" aria-hidden="true" />

                <div className="mt-6 flex flex-wrap items-center gap-5">
                  <Button
                    type="submit"
                    variant="ink"
                    disabled={status === "sending"}
                    seed="send-message"
                  >
                    <FiMail className="h-4 w-4" />
                    {status === "sending" ? "Sending..." : "Send Message"}
                  </Button>
                  <p aria-live="polite" className={`text-sm ${statusTone}`}>
                    {statusText}
                  </p>
                </div>
              </form>
            </InkShape>
          </InkReveal>
        </div>
      </div>
    </section>
  );
}
