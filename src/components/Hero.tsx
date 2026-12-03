"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { profile, company } from "@/data/portfolio";
import { useIntro } from "@/components/providers/IntroProvider";
import { useScrollTo } from "@/components/providers/SmoothScroll";
import { EASE } from "@/lib/animations";
import { CtaLink } from "./ui/CtaLink";
import { WordReveal } from "./ui/WordReveal";
import { SolarPortrait } from "./SolarPortrait";
import { SolarClock } from "./SolarClock";

export function Hero() {
  const { ready } = useIntro();
  const scrollTo = useScrollTo();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-16%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);

  return (
    <section
      id="home"
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-night pt-24"
    >
      {/* Background: stars and two soft lights — sun (warm) and sky (panel blue) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="stars absolute inset-0" />
        <motion.div
          style={{ y: glowY }}
          className="absolute top-[-30%] right-[-20%] size-[75vw] max-w-[1100px] rounded-full bg-[radial-gradient(circle,rgba(217,154,78,0.22),rgba(184,116,63,0.06)_40%,transparent_65%)] blur-2xl"
        />
        <div className="absolute bottom-[-35%] left-[-25%] size-[70vw] rounded-full bg-[radial-gradient(circle,rgba(61,107,255,0.24),transparent_62%)] blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night to-transparent" />
      </div>

      {/* Vertical side label (desktop) */}
      <motion.p
        aria-hidden
        className="eyebrow absolute top-1/2 left-4 hidden origin-left -translate-y-1/2 -rotate-90 text-white/30 xl:block"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 1.2, delay: 1.4 }}
      >
        Est. 2016 — {company.name} — {company.headquarters}
      </motion.p>

      <div className="container-x relative grid flex-1 grid-cols-1 items-center gap-16 pt-8 pb-10 lg:grid-cols-12 lg:gap-8 lg:py-10">
        {/* ---------- Copy ---------- */}
        <motion.div style={{ y: textY, opacity: fade }} className="order-1 lg:col-span-7">
          <motion.p
            className="eyebrow inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] py-2 pr-4 pl-3 text-haze backdrop-blur"
            initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
            animate={ready ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 1, ease: EASE, delay: 0.3 }}
          >
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-sun" />
              <span className="relative size-2 rounded-full bg-sun" />
            </span>
            {profile.shortDesignation} · {profile.company}
          </motion.p>

          <h1 id="hero-title" className="text-display-xl mt-8 text-balance">
            <span className="sr-only">
              {profile.displayName}, {profile.designation} of {profile.company}.{" "}
            </span>
            {profile.headline.map((line, i) => (
              <span key={i} className="block">
                <WordReveal text={line} animate={ready} delay={0.35 + i * 0.22} stagger={0.08} />
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-8 max-w-xl text-lg leading-relaxed text-haze"
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: EASE, delay: 0.9 }}
          >
            {profile.intro}
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: EASE, delay: 1.05 }}
          >
            <CtaLink href="#journey" icon="down">
              Explore My Journey
            </CtaLink>
            <CtaLink href="#contact" variant="outline">
              Connect With Me
            </CtaLink>
          </motion.div>

          {/* Verified credentials */}
          <motion.ul
            className="mt-12 grid max-w-xl grid-cols-2 border-t border-white/10 sm:grid-cols-4"
            initial="hidden"
            animate={ready ? "show" : "hidden"}
            transition={{ staggerChildren: 0.08, delayChildren: 1.25 }}
          >
            {profile.credentials.map((c) => (
              <motion.li
                key={c}
                variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.7, ease: EASE }}
                className="eyebrow flex items-center gap-2 pt-5 pr-3 text-cream/75"
              >
                <span aria-hidden className="bg-sunrise size-1.5 shrink-0 rounded-full" />
                {c}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* ---------- Portrait: a solar array ---------- */}
        <motion.div style={{ y: portraitY }} className="order-2 lg:col-span-5">
          <SolarPortrait ready={ready} />
        </motion.div>
      </div>

      {/* ---------- Footer row ---------- */}
      <motion.div
        className="container-x relative z-10 hidden items-end justify-between pb-8 lg:flex"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 1.6 }}
      >
        <a
          href="#about"
          className="group flex items-center gap-4 text-haze transition-colors hover:text-cream"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("#about");
          }}
        >
          <span className="relative flex h-11 w-7 justify-center rounded-full border border-white/25 pt-2">
            <span className="h-2 w-[3px] animate-bounce rounded-full bg-sun" />
          </span>
          <span className="eyebrow">Scroll to explore</span>
        </a>
        <SolarClock />
      </motion.div>
    </section>
  );
}
