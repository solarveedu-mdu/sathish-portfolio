"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { ArrowUpRight, BadgeCheck, Clock, MapPin } from "lucide-react";
import { company, type Service } from "@/data/portfolio";
import { EASE, VIEWPORT } from "@/lib/animations";
import { shouldShow } from "@/lib/content";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { CtaLink } from "./ui/CtaLink";
import { WordReveal } from "./ui/WordReveal";

export function CompanyProfile() {
  const services = company.services;

  return (
    <section id="solar-veedu" aria-labelledby="company-title" className="theme-light section-y relative overflow-hidden bg-[#fbf6ec]">
      <div aria-hidden className="pointer-events-none absolute -top-40 right-[-10%] size-[50rem] rounded-full bg-[radial-gradient(circle,rgba(232,182,95,0.28),transparent_65%)] blur-2xl" />
      <div className="container-x relative">
        <SectionHeading
          id="company-title"
          index="04"
          label="The Company"
          title="Solar {Veedu.}"
          intro={company.nameMeaning}
          tone="light"
        />

        <div className="mt-16 grid gap-12 lg:mt-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow text-night/60">{company.tagline}</p>
            <p className="text-lead mt-6 text-night">{company.overview}</p>
            <p className="mt-8 inline-flex items-center gap-3 rounded-full bg-night py-2 pr-5 pl-2 text-sm text-cream">
              <span className="bg-sunrise flex size-7 items-center justify-center rounded-full">
                <BadgeCheck aria-hidden className="size-4 text-night" />
              </span>
              <span className="text-[#f7f2e8]">{company.credentials}</span>
            </p>
          </Reveal>
          <div className="lg:col-span-5 lg:col-start-8">
            {shouldShow(company.approach) ? (
              <Reveal delay={0.1}>
                <h3 className="eyebrow text-gold">Customer-focused approach</h3>
                <p className="mt-4 text-lg leading-relaxed text-night/70">{company.approach}</p>
              </Reveal>
            ) : null}
            <Reveal delay={0.2} className="mt-10">
              <CtaLink href={company.url} external variant="outline-dark">
                Visit Solar Veedu Website
              </CtaLink>
            </Reveal>
          </div>
        </div>

        {/* Services: compact cards */}
        <h3 className="eyebrow mt-24 text-gold lg:mt-32">Services</h3>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} total={services.length} />
          ))}
          {/* "And more" card completes the grid */}
          <motion.li
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.9, ease: EASE, delay: (services.length % 3) * 0.1 }}
            className="sm:col-span-2 lg:col-span-1"
          >
            <a
              href={company.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-full min-h-64 flex-col justify-between overflow-hidden rounded-[1.5rem] border border-night/15 bg-[linear-gradient(150deg,#f8e3ad,#ecc06c_55%,#d99a4e)] p-7 text-[#05071a] transition-all duration-500 ease-[var(--ease-expo)] hover:-translate-y-1.5 hover:shadow-[0_34px_60px_-28px_rgba(138,90,28,0.6)]"
            >
              <span aria-hidden className="pointer-events-none absolute -right-16 -bottom-16 size-56 rounded-full border border-[#05071a]/15" />
              <span aria-hidden className="pointer-events-none absolute -right-6 -bottom-6 size-32 rounded-full border border-[#05071a]/15" />
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase opacity-70">And more</span>
              <span className="relative">
                <span className="block text-2xl font-medium tracking-[-0.03em]">Every solar need, one team.</span>
                <span className="mt-3 block text-sm leading-relaxed opacity-80">{company.moreServices.replace(/^Also:\s*(.)/, (_, c: string) => c.toUpperCase())}</span>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                  Visit solarveedu.com
                  <ArrowUpRight aria-hidden className="size-4 transition-transform duration-500 group-hover:rotate-45" />
                </span>
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </motion.li>
        </ul>

        {/* Presence */}
        <div className="mt-24 grid items-center gap-12 lg:mt-32 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h3 className="text-display-md">
              <WordReveal text="Rooted in {Madurai.}" />
            </h3>
            <Reveal>
              <address className="mt-6 space-y-2 text-night/70 not-italic">
                <span className="flex items-start gap-2">
                  <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-gold" />
                  Corporate office: {company.address}
                </span>
                <span className="flex items-start gap-2">
                  <Clock aria-hidden className="mt-1 size-4 shrink-0 text-gold" />
                  {company.hours}
                </span>
              </address>
            </Reveal>
          </div>
          <motion.figure
            className="relative overflow-hidden rounded-[2rem] lg:col-span-6"
            initial={{ clipPath: "circle(0% at 50% 50%)" }}
            whileInView={{ clipPath: "circle(75% at 50% 50%)" }}
            viewport={VIEWPORT}
            transition={{ duration: 1.6, ease: EASE }}
          >
            <div className="group relative aspect-[4/3]">
              <Image
                src={company.presenceImage.src}
                alt={company.presenceImage.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-[72%_50%] transition-transform duration-[1.6s] ease-[var(--ease-expo)] group-hover:scale-105"
              />
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,7,26,0.8),transparent_55%)]" />
              <figcaption className="absolute bottom-0 left-0 p-6 text-[#f7f2e8]">
                <span className="eyebrow text-[#E8B65F]">Engineering &amp; installation</span>
                <span className="font-display mt-2 block text-lg font-medium tracking-tight">
                  From site inspection to testing and commissioning.
                </span>
              </figcaption>
            </div>
          </motion.figure>
        </div>
      </div>

    </section>
  );
}

function ServiceCard({ service: s, index: i, total }: { service: Service; index: number; total: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.9, ease: EASE, delay: (i % 3) * 0.1 }}
    >
      <a
        href={s.url}
        target="_blank"
        rel="noopener noreferrer"
        className="theme-dark group flex h-full flex-col rounded-[1.5rem] bg-night p-2.5 shadow-[0_24px_50px_-30px_rgba(5,7,26,0.7)] ring-1 ring-white/[0.06] transition-all duration-500 ease-[var(--ease-expo)] hover:-translate-y-1.5 hover:shadow-[0_34px_60px_-28px_rgba(5,7,26,0.85)]"
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-[1.1rem]">
          <Image
            src={s.image.src}
            alt={s.image.alt}
            fill
            sizes="(min-width: 1024px) 26rem, (min-width: 640px) 45vw, 92vw"
            className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover:scale-110"
          />
          <span className="absolute top-3 left-3 rounded-full bg-night/75 px-2.5 py-1 font-mono text-[10px] tracking-[0.2em] text-sun backdrop-blur">
            {String(i + 1).padStart(2, "0")} — {String(total).padStart(2, "0")}
          </span>
        </div>
        <div className="flex flex-1 items-start justify-between gap-4 px-3 pt-5 pb-3">
          <div>
            <h4 className="text-xl font-medium tracking-[-0.03em]">{s.title}</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-haze">{s.description}</p>
          </div>
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/15 transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-sun group-hover:text-night">
            <ArrowUpRight aria-hidden className="size-4" />
          </span>
        </div>
        <span className="sr-only">(opens on solarveedu.com in a new tab)</span>
      </a>
    </motion.li>
  );
}
