// ============================================================
// Contact: a definition table of channels, then the form.
//
// The form logic is untouched: it posts to a Lambda Function URL
// which sends via SES. The honeypot is still positioned
// off-screen rather than display:none (which some bots detect)
// and is never announced or tabbable.
//
// Status feedback is text first. The dot is a scan aid; the
// sentence is the message, so the state survives for anyone who
// cannot resolve the colour.
// ============================================================
import { useState } from "react";
import { personalInfo } from "../../data/resumeData";
import Button from "../ui/Button";
import { DefinitionTable, SectionLabel, StatusDot } from "../docs";
import type { DefinitionRow, Status } from "../docs";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMPTY: FormData = { name: "", email: "", subject: "", message: "" };

type SendState = "idle" | "sending" | "sent" | "error";

// Public Lambda Function URL -> SES. Public by necessity: a browser
// form has to be able to call it. Abuse protection lives inside the
// Lambda (honeypot, length caps, per-IP rate limit), not in trying to
// keep this address secret.
const CONTACT_ENDPOINT =
  "https://tqvpio4p36oyc7ltgixwfhiz2a0selhz.lambda-url.ap-south-1.on.aws/";

export default function Contact() {
  const [form, setForm] = useState<FormData>(EMPTY);
  const [state, setState] = useState<SendState>("idle");
  const [error, setError] = useState("");
  // Honeypot. Hidden from people, commonly auto-filled by bots; the
  // Lambda silently discards any submission that fills it in.
  const [company, setCompany] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (state !== "sending") {
      setState("idle");
      setError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state === "sending") return;

    setState("sending");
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
        setState("error");
        return;
      }

      setForm(EMPTY);
      setState("sent");
    } catch {
      // Offline, DNS failure, or the request was blocked.
      setError("Could not reach the server. Please email me directly.");
      setState("error");
    }
  };

  const channels: DefinitionRow[] = [
    {
      term: "Email",
      definition: (
        <a href={`mailto:${personalInfo.email}`} className="break-all">
          {personalInfo.email}
        </a>
      ),
    },
    {
      term: "GitHub",
      definition: (
        <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
          github.com/UttamKuma04
        </a>
      ),
    },
    {
      term: "LinkedIn",
      definition: (
        <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
          linkedin.com/in/uttam-kumar
        </a>
      ),
    },
    { term: "Based in", definition: personalInfo.location },
  ];

  // Status is reported as a dot plus a sentence, never colour alone.
  const feedback: { status: Status | null; text: string } =
    state === "sent"
      ? { status: "ok", text: "Message sent. I usually reply within a day." }
      : state === "error"
        ? { status: "down", text: error }
        : state === "sending"
          ? { status: "warn", text: "Sending..." }
          : { status: null, text: "Goes straight to my inbox." };

  return (
    <section id="contact" className="section">
      <SectionLabel>08 / Contact</SectionLabel>
      <h2 className="mt-4 text-24">Contact</h2>

      <p className="prose mt-6 text-16">
        Open to full-time SDE and backend engineering roles. I reply within a
        day.
      </p>

      <DefinitionTable className="mt-12" rows={channels} />

      <form onSubmit={handleSubmit} className="mt-16">
        <h3 className="text-20">Send a message</h3>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="field-label">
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
              className="field"
            />
          </div>
          <div>
            <label htmlFor="email" className="field-label">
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
              className="field"
            />
          </div>
        </div>

        <div className="mt-6">
          <label htmlFor="subject" className="field-label">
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
            className="field"
          />
        </div>

        <div className="mt-6">
          <label htmlFor="message" className="field-label">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={7}
            placeholder="A little about the role or project..."
            required
            maxLength={5000}
            className="field resize-y"
          />
        </div>

        {/* Honeypot: positioned off-screen rather than display:none,
            which some bots detect. Never announced, never tabbable. */}
        <div
          aria-hidden="true"
          className="absolute left-[-9999px] h-px w-px overflow-hidden"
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

        <div className="mt-8 flex flex-wrap items-center gap-4 border-t pt-6">
          <Button type="submit" variant="primary" disabled={state === "sending"}>
            {state === "sending" ? "Sending..." : "Send message"}
          </Button>

          <p aria-live="polite" className="flex items-center gap-2 text-14 text-ink-secondary">
            {feedback.status && (
              <StatusDot status={feedback.status} label={`Status: ${state}`} />
            )}
            {feedback.text}
          </p>
        </div>
      </form>
    </section>
  );
}
