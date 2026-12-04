// ============================================================
// Contact form handler — Lambda Function URL -> SES.
//
// This endpoint is public (auth NONE), which a browser form
// requires, so abuse protection is part of the handler rather
// than something layered on later:
//   - honeypot field that real users never fill in
//   - hard length caps on every field
//   - header/newline stripping so Reply-To cannot be injected
//   - per-IP rate limit (best-effort, in warm-container memory)
// ============================================================
import {
  SESv2Client,
  SendEmailCommand,
} from "@aws-sdk/client-sesv2";

const ses = new SESv2Client({});

const RECIPIENT = "uttamraj5050@gmail.com";
const SENDER = "uttamraj5050@gmail.com"; // must be an SES-verified identity

const LIMITS = { name: 120, email: 254, subject: 160, message: 5000 };

// Best-effort throttle. Lambda containers are per-instance, so this
// slows casual abuse rather than guaranteeing a global limit.
const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 3;
const hits = new Map();

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST,OPTIONS",
  "Access-Control-Allow-Headers": "content-type",
  "Content-Type": "application/json",
};

const reply = (statusCode, body) => ({
  statusCode,
  headers: CORS,
  body: JSON.stringify(body),
});

/** Strip CR/LF so a crafted field cannot inject extra mail headers. */
const clean = (value, max) =>
  String(value ?? "")
    .replace(/[\r\n]+/g, " ")
    .trim()
    .slice(0, max);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // bound memory
  return recent.length > RATE_MAX;
}

export const handler = async (event) => {
  const method = event?.requestContext?.http?.method;
  if (method === "OPTIONS") return { statusCode: 204, headers: CORS, body: "" };
  if (method !== "POST") return reply(405, { error: "Method not allowed" });

  let payload;
  try {
    const raw = event.isBase64Encoded
      ? Buffer.from(event.body, "base64").toString("utf8")
      : event.body;
    payload = JSON.parse(raw || "{}");
  } catch {
    return reply(400, { error: "Invalid JSON" });
  }

  // Honeypot: hidden from humans, commonly auto-filled by bots.
  // Return 200 so the bot cannot tell it was rejected.
  if (clean(payload.company, 100)) return reply(200, { ok: true });

  const name = clean(payload.name, LIMITS.name);
  const email = clean(payload.email, LIMITS.email);
  const subject = clean(payload.subject, LIMITS.subject);
  const message = String(payload.message ?? "").trim().slice(0, LIMITS.message);

  if (!name || !email || !subject || !message) {
    return reply(400, { error: "All fields are required." });
  }
  if (!EMAIL_RE.test(email)) {
    return reply(400, { error: "That email address does not look valid." });
  }

  const ip = event?.requestContext?.http?.sourceIp ?? "unknown";
  if (rateLimited(ip)) {
    return reply(429, { error: "Too many messages. Try again in a minute." });
  }

  try {
    await ses.send(
      new SendEmailCommand({
        FromEmailAddress: `Portfolio Contact <${SENDER}>`,
        Destination: { ToAddresses: [RECIPIENT] },
        // Replying in the mail client goes straight to the visitor.
        ReplyToAddresses: [email],
        Content: {
          Simple: {
            Subject: { Data: `[Portfolio] ${subject}`, Charset: "UTF-8" },
            Body: {
              Text: {
                Charset: "UTF-8",
                Data: [
                  message,
                  "",
                  "—",
                  `From: ${name} <${email}>`,
                  `IP:   ${ip}`,
                  `Sent: ${new Date().toISOString()}`,
                ].join("\n"),
              },
            },
          },
        },
      })
    );
    return reply(200, { ok: true });
  } catch (err) {
    console.error("SES send failed:", err);
    return reply(502, { error: "Could not send right now. Please email directly." });
  }
};
