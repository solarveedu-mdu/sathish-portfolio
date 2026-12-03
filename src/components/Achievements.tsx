"use client";

import { motion } from "motion/react";
import { achievements, settings } from "@/data/portfolio";
import { shouldShow } from "@/lib/content";
import { EASE, VIEWPORT } from "@/lib/animations";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { Counter } from "./ui/Counter";
import { SpotlightCard } from "./ui/SpotlightCard";

/**
 * Statistics are only animated and shown as numbers when `verified: true`
 * and a value is supplied. Unverified slots render a neutral dash while
 * editing and are hidden entirely once `hidePlaceholders` is enabled.
 */
export function Achievements() {
  const stats = achievements.stats.filter((s) => (s.verified && s.value !== null) || !settings.hidePlaceholders);
  const highlights = achievements.highlights.filter(
    (h) => (h.verified && shouldShow(h.title)) || !settings.hidePlaceholders,
  );

  if (!stats.length && !highlights.length) return null;

  return (
    <section id="achievements" aria-labelledby="achievements-title" className="section-y relative overflow-hidden bg-night-2">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(61,107,255,0.22),transparent_70%)]" />
      <div aria-hidden className="stars pointer-events-none absolute inset-0 opacity-50" />
      <div className="container-x relative">
        <SectionHeading
          id="achievements-title"
          index="05"
          label="Achievements & Milestones"
          title="Measured in {homes,} not headlines."
          intro="The scale of Solar Veedu's work under his leadership, as published by the company."
          align="center"
        />

        {stats.length ? (
          <dl className="mt-20 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => {
              const verified = s.verified && s.value !== null;
              return (
                <Reveal key={i} delay={i * 0.1}>
                  <SpotlightCard className="flex h-full flex-col-reverse justify-end gap-4 p-7 sm:p-8">
                    <dt className="text-haze">{s.label}</dt>
                    <dd>
                      <div className="relative mb-6 size-16">
                        <svg viewBox="0 0 64 64" className="absolute inset-0 -rotate-90" aria-hidden>
                          <defs>
                            <linearGradient id={`ring-${i}`} x1="0" x2="1">
                              <stop offset="0%" stopColor="#F6DFA4" />
                              <stop offset="100%" stopColor="#B8743F" />
                            </linearGradient>
                          </defs>
                          <circle cx="32" cy="32" r="28" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
                          <motion.circle
                            cx="32"
                            cy="32"
                            r="28"
                            fill="none"
                            stroke={`url(#ring-${i})`}
                            strokeWidth="3"
                            strokeLinecap="round"
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 0.25 + i * 0.22 }}
                            viewport={VIEWPORT}
                            transition={{ duration: 2.2, ease: EASE, delay: 0.2 + i * 0.1 }}
                          />
                        </svg>
                        <span aria-hidden className="bg-sunrise absolute inset-[38%] rounded-full shadow-[0_0_16px_rgba(217,154,78,0.9)]" />
                      </div>
                      <span className="font-display block text-[clamp(2.6rem,4.4vw,4rem)] leading-none font-semibold tracking-tight">
                        {verified ? (
                          <span className="text-sunrise">
                            <Counter value={s.value as number} prefix={s.prefix} suffix={s.suffix} />
                          </span>
                        ) : (
                          <>
                            <span aria-hidden className="text-white/25">—</span>
                            <span className="eyebrow mt-3 block text-sun/80">Awaiting verified figure</span>
                          </>
                        )}
                      </span>
                    </dd>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </dl>
        ) : null}
        {stats.some((s) => s.verified) ? (
          <p className="eyebrow mt-6 text-center text-haze/70">{achievements.source}</p>
        ) : null}

        {highlights.length ? (
          <ul className="mt-20 overflow-hidden rounded-[2rem] border border-white/10">
            {highlights.map((h, i) => (
              <Reveal
                as="li"
                key={i}
                delay={i * 0.08}
                className="group relative grid gap-3 border-b border-white/10 px-6 py-8 last:border-b-0 sm:grid-cols-[9rem_1fr_1.2fr] sm:items-center sm:gap-8 sm:px-10"
              >
                <span aria-hidden className="bg-sunrise absolute inset-0 origin-left scale-x-0 opacity-[0.08] transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-x-100" />
                <span className="font-display relative text-2xl font-semibold text-sunrise">{h.year}</span>
                <span className="font-display relative text-lg font-medium tracking-tight sm:text-xl">
                  {h.title}
                  {!h.verified ? (
                    <span className="eyebrow mt-2 block text-[10px] text-haze">Pending verification</span>
                  ) : null}
                </span>
                <span className="relative leading-relaxed text-haze">{h.description}</span>
              </Reveal>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
