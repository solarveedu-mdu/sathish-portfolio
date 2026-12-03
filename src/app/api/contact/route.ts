import nodemailer from "nodemailer";
import { contact } from "@/data/portfolio";

/*
 * Contact form → email.
 *
 * Sends each enquiry to CONTACT_TO (default: the email in portfolio.ts) over
 * SMTP. Configure these environment variables (.env.local locally, and in
 * your host's dashboard, e.g. Vercel → Settings → Environment Variables):
 *
 *   SMTP_HOST   e.g. smtp.gmail.com / smtp.hostinger.com / smtp.zoho.in
 *   SMTP_PORT   465 (SSL) or 587 (STARTTLS)
 *   SMTP_USER   the mailbox login, e.g. info@solarveedu.com
 *   SMTP_PASS   its password (for Gmail: an App Password)
 *   CONTACT_TO  optional — where enquiries go (defaults to portfolio.ts email)
 *
 * Without SMTP settings the route answers 503 and the form falls back to
 * opening the visitor's email app, so no message is silently lost.
 */

const MAX = { name: 120, email: 200, phone: 40, topic: 80, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Basic per-IP rate limit (per server instance): 5 messages per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\r\n]+/g, " ").trim().slice(0, max) : "";

export async function POST(request: Request) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  // Rate limit
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) {
    return Response.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field. Pretend success.
  if (typeof body.company_website === "string" && body.company_website.trim()) {
    return Response.json({ ok: true });
  }

  const name = clean(body.name, MAX.name);
  const email = clean(body.email, MAX.email);
  const phone = clean(body.phone, MAX.phone);
  const topic = clean(body.topic, MAX.topic) || "General enquiry";
  const message = typeof body.message === "string" ? body.message.trim().slice(0, MAX.message) : "";

  if (name.length < 2 || !EMAIL_RE.test(email) || message.length < 10) {
    return Response.json({ ok: false, error: "invalid" }, { status: 422 });
  }

  const port = Number(SMTP_PORT) || 465;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const to = CONTACT_TO || contact.email;
  const subject = `${topic} — ${name} (portfolio enquiry)`;
  const text = [
    `New enquiry from the portfolio website`,
    ``,
    `Name:    ${name}`,
    `Email:   ${email}`,
    `Phone:   ${phone || "—"}`,
    `Topic:   ${topic}`,
    ``,
    message,
  ].join("\n");
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;color:#05071a">
      <p style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#8a5a1c">New portfolio enquiry</p>
      <h2 style="margin:4px 0 16px">${escape(topic)}</h2>
      <table style="border-collapse:collapse;font-size:14px">
        <tr><td style="padding:4px 16px 4px 0;color:#666">Name</td><td>${escape(name)}</td></tr>
        <tr><td style="padding:4px 16px 4px 0;color:#666">Email</td><td><a href="mailto:${escape(email)}">${escape(email)}</a></td></tr>
        <tr><td style="padding:4px 16px 4px 0;color:#666">Phone</td><td>${escape(phone || "—")}</td></tr>
      </table>
      <div style="margin-top:20px;padding:16px;background:#f7f2e8;border-radius:8px;white-space:pre-wrap;font-size:15px;line-height:1.5">${escape(message)}</div>
      <p style="margin-top:20px;font-size:12px;color:#888">Reply to this email to answer ${escape(name)} directly.</p>
    </div>`;

  try {
    await transporter.sendMail({
      from: { name: "Portfolio contact form", address: SMTP_USER },
      to,
      replyTo: { name, address: email },
      subject,
      text,
      html,
    });
  } catch (err) {
    console.error("[contact] send failed:", err);
    return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
  }

  hits.set(ip, [...recent, now]);
  return Response.json({ ok: true });
}
