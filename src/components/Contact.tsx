"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Check, Globe, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { company, contact, settings } from "@/data/portfolio";
import { EASE } from "@/lib/animations";
import { hasMedia } from "@/lib/sections";
import { cn, isFilled, telHref } from "@/lib/content";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { Magnetic } from "./ui/Magnetic";
import { FacebookIcon, InstagramIcon, LinkedInIcon } from "./ui/Icons";

type Status = "idle" | "sending" | "sent" | "mail" | "error" | "limited";
type Errors = Partial<Record<"name" | "email" | "message", string>>;

const channels = [
  { label: "Managing Director's line", value: contact.phone, href: isFilled(contact.phone) ? telHref(contact.phone) : "", icon: Phone },
  { label: "Email", value: contact.email, href: isFilled(contact.email) ? `mailto:${contact.email}` : "", icon: Mail },
  {
    label: "Corporate office",
    value: company.address,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Solar Veedu, ${company.address}`)}`,
    icon: MapPin,
    external: true,
  },
  { label: "LinkedIn", value: "LinkedIn profile", href: contact.linkedin, icon: LinkedInIcon, external: true },
  { label: "Instagram", value: "@solarveedu", href: contact.instagram, icon: InstagramIcon, external: true },
  { label: "Facebook", value: "Solar Veedu", href: contact.facebook, icon: FacebookIcon, external: true },
  { label: "Company website", value: "solarveedu.com", href: contact.website, icon: Globe, external: true },
];

/** The site's own email route (src/app/api/contact), unless an external form endpoint is set. */
const ENDPOINT = isFilled(contact.formEndpoint) ? contact.formEndpoint : "/api/contact";
const canSubmit = true;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  if (String(data.get("name") ?? "").trim().length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.get("email") ?? "").trim()))
    errors.email = "Please enter a valid email address.";
  if (String(data.get("message") ?? "").trim().length < 10)
    errors.message = "Please write a message of at least 10 characters.";
  return errors;
}

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (String(data.get("company_website") ?? "")) return; // honeypot

    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }

    const payload = {
      name: String(data.get("name")).trim(),
      email: String(data.get("email")).trim(),
      phone: String(data.get("phone") ?? "").trim(),
      topic: String(data.get("topic") ?? ""),
      message: String(data.get("message")).trim(),
    };

    setStatus("sending");
    let res: Response;
    try {
      res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...payload, company_website: String(data.get("company_website") ?? "") }),
      });
    } catch {
      setStatus("error");
      return;
    }

    if (res.ok) {
      setStatus("sent");
      form.reset();
      return;
    }
    if (res.status === 429) {
      setStatus("limited");
      return;
    }
    if (res.status === 503 && isFilled(contact.email)) {
      // Email delivery is not configured on the server yet: hand the message
      // to the visitor's email app instead, so nothing is lost.
      const body = [payload.message, "", `— ${payload.name}`, payload.email, payload.phone]
        .filter(Boolean)
        .join("\n");
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
        `${payload.topic} — from ${payload.name}`,
      )}&body=${encodeURIComponent(body)}`;
      setStatus("mail");
      return;
    }
    setStatus("error");
  };

  const visibleChannels = channels.filter((c) => isFilled(c.href) || !settings.hidePlaceholders);

  const field =
    "peer w-full border-0 border-b bg-transparent px-0 pt-6 pb-3 text-lg text-white placeholder-transparent transition-colors focus:ring-0 focus:outline-none";

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y relative overflow-hidden bg-night-2">
      <div aria-hidden className="pointer-events-none absolute -right-[20vw] -bottom-[40vw] size-[70vw] rounded-full bg-[radial-gradient(circle,rgba(217,154,78,0.25),transparent_62%)]" />
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 size-[40rem] rounded-full bg-[radial-gradient(circle,rgba(61,107,255,0.2),transparent_65%)]" />
      <div aria-hidden className="stars pointer-events-none absolute inset-0 opacity-40" />
      <div className="container-x relative">
        <SectionHeading
          id="contact-title"
          index={hasMedia ? "08" : "07"}
          label="Contact & Connect"
          title="Let's power {what's next.}"
          intro="For partnerships, media, speaking invitations or a conversation about solar for your home, business or farm — reach out directly. Office hours: Monday to Saturday, 9 am – 5 pm."
        />

        <div className="mt-14 grid gap-10 sm:mt-20 lg:mt-24 lg:grid-cols-12 lg:gap-16">
          {/* Channels */}
          <ul className="lg:col-span-5">
            {visibleChannels.map((c, i) => {
              const Icon = c.icon;
              const available = isFilled(c.href);
              const inner = (
                <>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sun/10 sm:size-11 text-sun ring-1 ring-sun/25 transition-colors duration-500 group-hover:bg-sun group-hover:text-night"><Icon aria-hidden className="size-5" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="eyebrow block text-mist">{c.label}</span>
                    <span className={cn("mt-1 block text-[15px] leading-snug tracking-tight break-words sm:text-lg", !available && "text-white/35")}>
                      {available ? c.value : "To be added"}
                    </span>
                  </span>
                  {available ? (
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 shrink-0 text-mist transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold sm:size-5"
                    />
                  ) : null}
                </>
              );
              return (
                <Reveal as="li" key={c.label} delay={i * 0.06} className="mb-3">
                  {available ? (
                    <a
                      href={c.href}
                      {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="glass group relative flex items-center gap-4 overflow-hidden rounded-2xl px-4 py-4 transition-colors duration-500 hover:border-sun/40 sm:gap-5 sm:px-5 sm:py-5"
                    >
                      {inner}
                      {c.external ? <span className="sr-only">(opens in a new tab)</span> : null}
                    </a>
                  ) : (
                    <div className="glass flex items-center gap-4 rounded-2xl px-4 py-4 sm:gap-5 sm:px-5 sm:py-5">{inner}</div>
                  )}
                </Reveal>
              );
            })}
          </ul>

          {/* Form */}
          <Reveal className="ring-sun self-start rounded-[2rem] lg:col-span-7 lg:col-start-6" delay={0.1}>
            <div className="rounded-[2rem] bg-night p-5 sm:p-10">
            <form noValidate onSubmit={onSubmit} className="space-y-6 sm:space-y-8" aria-describedby="form-status">
              <div className="grid gap-6 sm:grid-cols-2 sm:gap-8">
                <div className="relative">
                  <input
                    id="name"
                    name="name"
                    autoComplete="name"
                    placeholder="Your name"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={cn(field, errors.name ? "border-red-400" : "border-white/15 focus:border-sun")}
                  />
                  <label htmlFor="name" className="eyebrow absolute top-0 left-0 text-mist">
                    Name *
                  </label>
                  {errors.name ? <p id="name-error" className="mt-2 text-sm text-red-300">{errors.name}</p> : null}
                </div>
                <div className="relative">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={cn(field, errors.email ? "border-red-400" : "border-white/15 focus:border-sun")}
                  />
                  <label htmlFor="email" className="eyebrow absolute top-0 left-0 text-mist">
                    Email *
                  </label>
                  {errors.email ? <p id="email-error" className="mt-2 text-sm text-red-300">{errors.email}</p> : null}
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 sm:gap-8">
                <div className="relative">
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="Phone"
                    className={cn(field, "border-white/15 focus:border-sun")}
                  />
                  <label htmlFor="phone" className="eyebrow absolute top-0 left-0 text-mist">
                    Phone (optional)
                  </label>
                </div>
                <div className="relative">
                  <select
                    id="topic"
                    name="topic"
                    defaultValue={contact.enquiryTypes[0]}
                    className={cn(field, "appearance-none border-white/15 focus:border-sun")}
                  >
                    {contact.enquiryTypes.map((t) => (
                      <option key={t} value={t} className="bg-night-2">
                        {t}
                      </option>
                    ))}
                  </select>
                  <label htmlFor="topic" className="eyebrow absolute top-0 left-0 text-mist">
                    Enquiry type
                  </label>
                </div>
              </div>

              <div className="relative">
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Your message"
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={cn(field, "resize-none", errors.message ? "border-red-400" : "border-white/15 focus:border-sun")}
                />
                <label htmlFor="message" className="eyebrow absolute top-0 left-0 text-mist">
                  Message *
                </label>
                {errors.message ? <p id="message-error" className="mt-2 text-sm text-red-300">{errors.message}</p> : null}
              </div>

              {/* Honeypot for bots */}
              <div aria-hidden className="absolute -left-[9999px]">
                <label htmlFor="company_website">Leave this empty</label>
                <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                <Magnetic className="w-full sm:w-auto">
                  <button
                    type="submit"
                    disabled={!canSubmit || status === "sending"}
                    className="bg-sunrise shine inline-flex h-14 w-full items-center justify-center gap-3 rounded-full px-8 sm:w-auto text-sm font-semibold text-night shadow-[0_10px_40px_-10px_rgba(217,154,78,0.8)] transition-shadow duration-500 hover:shadow-[0_14px_50px_-6px_rgba(217,154,78,1)] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {status === "sending" ? (
                      <Loader2 aria-hidden className="size-4 animate-spin" />
                    ) : status === "sent" ? (
                      <Check aria-hidden className="size-4" />
                    ) : null}
                    {status === "sending" ? "Sending…" : "Send message"}
                  </button>
                </Magnetic>
                <div id="form-status" aria-live="polite" className="text-sm text-mist">
                    <motion.p
                      key={status}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                    >
                      {!canSubmit
                        ? "The contact form will be enabled once a contact email is added."
                        : status === "sent"
                          ? "Thank you — your message has been sent. We'll get back to you soon."
                          : status === "mail"
                            ? "Your email app should open with the message ready to send."
                            : status === "limited"
                              ? "You've sent several messages already. Please wait a few minutes, or call us directly."
                              : status === "error"
                              ? "Your message could not be sent. Please try again, or email us directly."
                              : "Fields marked * are required."}
                    </motion.p>
                </div>
              </div>
            </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
