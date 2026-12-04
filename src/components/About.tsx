"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Compass, Handshake, Sprout } from "lucide-react";
import { about, profile, company } from "@/data/portfolio";
import { EASE, VIEWPORT } from "@/lib/animations";
import { shouldShow, visibleItems } from "@/lib/content";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { SmartImage } from "./ui/SmartImage";
import { SpotlightCard } from "./ui/SpotlightCard";

const BADGE_TEXT = `${profile.company} · Founder · Chairman · MD · `;

export function About() {
  const imageWrap = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: imageWrap, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const badgeRotate = useTransform(scrollYProgress, [0, 1], [0, 220]);

  const pillars = [
    { label: "Leadership background", text: about.leadershipBackground, icon: Compass },
    { label: "Business philosophy", text: about.businessPhilosophy, icon: Handshake },
    { label: "Renewable energy commitment", text: about.renewableCommitment, icon: Sprout },
  ].filter((p) => shouldShow(p.text));

  const strengths = visibleItems(about.strengths, (s) => s);
  const biography = visibleItems(about.biography, (s) => s);

  return (
    <section id="about" aria-labelledby="about-title" className="section-y relative overflow-hidden bg-night">
      <div aria-hidden className="pointer-events-none absolute top-1/3 -left-60 size-[44rem] rounded-full bg-[radial-gradient(circle,rgba(61,107,255,0.18),transparent_65%)] blur-2xl" />
      <div className="container-x relative">
        <SectionHeading
          id="about-title"
          index="01"
          label="About the Leader"
          title="Engineering a {cleaner Tamil Nadu.}"
        />

        <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-14">
          {/* Portrait */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div ref={imageWrap} className="relative mx-auto max-w-[26rem] lg:max-w-none">
                {/* Soft warm light behind the shape */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -inset-[8%] bg-[radial-gradient(ellipse_at_55%_40%,rgba(232,182,95,0.16),transparent_62%)] blur-2xl"
                />

                {/* "Polaroid Stack" portrait: the photo as a cream-framed
                    print, tilted slightly, on two cards that fan out behind it.
                    Scroll-in: the stack drops in and the back cards fan open.
                    Hover: the print straightens and lifts; the cards fan wider. */}
                <motion.div
                  className="relative mx-auto aspect-[4/5] w-[88%]"
                  initial="hidden"
                  whileInView="show"
                  whileHover="hover"
                  viewport={VIEWPORT}
                >
                  {/* Back card — warm gold glass */}
                  <motion.div
                    aria-hidden
                    className="absolute inset-0 rounded-[1.75rem] border border-sun/30 bg-[linear-gradient(150deg,rgba(246,223,164,0.28),rgba(217,154,78,0.10)_55%,rgba(10,15,44,0.4))] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]"
                    variants={{
                      hidden: { rotate: 0, x: 0, opacity: 0 },
                      show: { rotate: 7, x: 18, opacity: 1 },
                      hover: { rotate: 10, x: 30, opacity: 1 },
                    }}
                    transition={{ duration: 1.1, ease: EASE, delay: 0.35 }}
                  />
                  {/* Middle card — night glass with a fine dot grid */}
                  <motion.div
                    aria-hidden
                    className="absolute inset-0 rounded-[1.75rem] border border-white/10 bg-night-3 bg-[radial-gradient(rgba(246,223,164,0.18)_1px,transparent_1px)] [background-size:14px_14px] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]"
                    variants={{
                      hidden: { rotate: 0, x: 0, opacity: 0 },
                      show: { rotate: -6, x: -16, opacity: 1 },
                      hover: { rotate: -9, x: -28, opacity: 1 },
                    }}
                    transition={{ duration: 1.1, ease: EASE, delay: 0.25 }}
                  />

                  {/* Front: the polaroid print */}
                  <motion.figure
                    className="absolute inset-0 m-0 rounded-[1.75rem] bg-cream p-3 pb-[4.5rem] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.95)] sm:p-3.5 sm:pb-20"
                    variants={{
                      hidden: { rotate: 0, y: 60, opacity: 0 },
                      show: { rotate: -2, y: 0, opacity: 1 },
                      hover: { rotate: 0, y: -8, opacity: 1 },
                    }}
                    transition={{ duration: 1.1, ease: EASE }}
                  >
                    <div className="relative h-full overflow-hidden rounded-[1.15rem] bg-night-3">
                      <motion.div style={{ y: imageY }} className="absolute inset-x-0 -inset-y-[6%]">
                        <SmartImage
                          src={profile.aboutPortrait.src}
                          alt={profile.aboutPortrait.alt}
                          fill
                          sizes="(min-width: 1024px) 34vw, 24rem"
                          className="object-cover object-[50%_20%]"
                        />
                      </motion.div>
                      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,transparent_55%,rgba(10,15,44,0.35)_100%)]" />
                    </div>
                    {/* Caption strip, written like a signed print */}
                    <figcaption className="absolute inset-x-0 bottom-0 flex h-[4.5rem] items-center justify-between px-5 sm:h-20 sm:px-6">
                      <span className="font-serif text-2xl leading-none text-night italic sm:text-[1.75rem]">
                        {profile.displayName}
                      </span>
                      <span className="text-right font-mono text-[10px] leading-snug tracking-[0.16em] text-night/60 uppercase">
                        {company.name}
                        <br />
                        Est. 2016
                      </span>
                    </figcaption>
                  </motion.figure>
                </motion.div>

                {/* Rotating circular badge — stamped on the polaroid's top corner */}
                <motion.div
                  aria-hidden
                  className="absolute -top-8 -right-2 z-10 size-28 sm:-top-10 sm:-right-4 sm:size-36"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={VIEWPORT}
                  transition={{ duration: 1, ease: EASE, delay: 0.6 }}
                >
                  <div className="relative size-full rounded-full bg-night ring-1 ring-white/10 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.9)]">
                    <motion.svg viewBox="0 0 200 200" className="absolute inset-0 size-full" style={{ rotate: badgeRotate }}>
                      <defs>
                        <path id="badge-circle" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
                      </defs>
                      <text className="fill-cream font-mono text-[12.5px] tracking-[0.18em] uppercase">
                        <textPath href="#badge-circle">{BADGE_TEXT}</textPath>
                      </text>
                    </motion.svg>
                    <span className="bg-sunrise absolute inset-[34%] flex items-center justify-center rounded-full text-2xl text-night">
                      ☀
                    </span>
                  </div>
                </motion.div>
              </div>

              <Reveal className="mx-auto mt-14 flex max-w-[26rem] items-center justify-between gap-4 border-t border-white/10 pt-4 lg:max-w-none">
                <span className="font-display text-sm font-medium">{profile.displayName}</span>
                <span className="eyebrow text-haze">{company.headquarters}</span>
              </Reveal>
            </div>
          </div>

          {/* Biography */}
          <div className="lg:col-span-7 lg:pl-6">
            {shouldShow(about.lead) ? (
              <Reveal>
                <p className="text-lead text-cream">
                  <span className="text-sun font-normal">“</span>
                  {about.lead}
                </p>
              </Reveal>
            ) : null}

            <div className="mt-10 space-y-6 text-lg leading-relaxed text-haze">
              {biography.map((paragraph, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>

            {pillars.length ? (
              <dl className="mt-14 grid gap-4">
                {pillars.map((p, i) => {
                  const Icon = p.icon;
                  return (
                    <Reveal key={p.label} delay={i * 0.08}>
                      <SpotlightCard className="p-6 sm:p-8">
                        <div className="flex gap-5 sm:gap-6">
                          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sun/25 to-flare/10 text-sun ring-1 ring-sun/30">
                            <Icon aria-hidden className="size-5" strokeWidth={1.6} />
                          </span>
                          <div>
                            <dt className="eyebrow text-sun">{p.label}</dt>
                            <dd className="mt-3 leading-relaxed text-cream/85">{p.text}</dd>
                          </div>
                        </div>
                      </SpotlightCard>
                    </Reveal>
                  );
                })}
              </dl>
            ) : null}

            {strengths.length ? (
              <div className="mt-16">
                <Reveal>
                  <h3 className="eyebrow text-haze">Professional strengths</h3>
                </Reveal>
                <motion.ol
                  className="mt-6 flex flex-wrap gap-3"
                  initial="hidden"
                  whileInView="show"
                  viewport={VIEWPORT}
                  transition={{ staggerChildren: 0.07 }}
                >
                  {strengths.map((s, i) => (
                    <motion.li
                      key={i}
                      variants={{
                        hidden: { opacity: 0, y: 20, scale: 0.85 },
                        show: { opacity: 1, y: 0, scale: 1 },
                      }}
                      transition={{ duration: 0.7, ease: EASE }}
                      whileHover={{ y: -4 }}
                      className="group flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] py-2.5 pr-5 pl-2.5 transition-colors duration-500 hover:border-sun/50 hover:bg-sun/10"
                    >
                      <span className="flex size-8 items-center justify-center rounded-full bg-white/[0.06] font-mono text-[11px] text-sun transition-colors duration-500 group-hover:bg-sun group-hover:text-night">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-base font-medium tracking-tight sm:text-lg">{s}</span>
                    </motion.li>
                  ))}
                </motion.ol>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
