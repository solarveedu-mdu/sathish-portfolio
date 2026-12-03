"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Home, Leaf, Sun } from "lucide-react";
import { vision } from "@/data/portfolio";
import { shouldShow, visibleItems } from "@/lib/content";
import { EASE, VIEWPORT } from "@/lib/animations";
import { Reveal } from "./ui/Reveal";
import { WordReveal } from "./ui/WordReveal";
import { SpotlightCard } from "./ui/SpotlightCard";

const icons = { sun: Sun, home: Home, leaf: Leaf };

/** Words in the vision statement that glow in the sunrise gradient once lit. */
const HIGHLIGHT = /^(trusted|energy|independence|sustainable|future\.?)$/i;

export function VisionMission() {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);
  const bandRef = useRef<HTMLElement>(null);

  const { scrollYProgress: bandProgress } = useScroll({ target: bandRef, offset: ["start end", "end start"] });
  const bandY = useTransform(bandProgress, [0, 1], ["-8%", "8%"]);

  // The sun rises behind the statement as the section scrolls in.
  const { scrollYProgress: sectionProgress } = useScroll({ target: sectionRef, offset: ["start end", "start start"] });
  const sunY = useTransform(sectionProgress, [0, 1], ["60%", "0%"]);
  const sunScale = useTransform(sectionProgress, [0, 1], [0.6, 1]);

  const words = vision.statement.split(" ");
  const pillars = visibleItems(vision.pillars, (p) => p.title);

  // Scroll-scrubbed reading effect: each word brightens as the reader moves through it.
  useEffect(() => {
    const el = statementRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-word]"),
        { opacity: 0.14, filter: "blur(3px)" },
        {
          opacity: 1,
          filter: "blur(0px)",
          ease: "none",
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="vision"
      ref={sectionRef}
      aria-labelledby="vision-title"
      className="section-y relative overflow-hidden bg-night"
    >
      {/* Rising sun */}
      <motion.div
        aria-hidden
        style={{ y: sunY, scale: sunScale }}
        className="pointer-events-none absolute top-[2%] left-1/2 size-[min(90vw,900px)] -translate-x-1/2"
      >
        <div className="sun-rays absolute -inset-[20%] animate-spin-slower opacity-70" />
        <div className="absolute inset-[20%] rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(255,215,106,0.35),rgba(217,154,78,0.18)_45%,transparent_70%)] blur-xl" />
      </motion.div>

      <div className="container-x relative">
        <div className="mx-auto max-w-5xl text-center">
          <Reveal>
            <p className="eyebrow inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pr-4 pl-1.5 text-haze">
              <span className="bg-sunrise flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-[10px] font-medium tracking-normal text-night">
                03
              </span>
              Vision &amp; Mission
            </p>
          </Reveal>
          <h2 id="vision-title" className="text-display-md mt-10 text-haze">
            <WordReveal text="The {vision}" />
          </h2>
          {shouldShow(vision.statement) ? (
            <p
              ref={statementRef}
              className="font-display mt-8 text-[clamp(1.6rem,3.4vw,3.3rem)] leading-[1.15] font-medium tracking-[-0.035em] text-balance"
            >
              {words.map((word, i) => (
                <span key={i} data-word className={`inline-block pr-[0.25em] ${HIGHLIGHT.test(word) ? "text-sun" : ""}`}>
                  {word}
                </span>
              ))}
            </p>
          ) : null}
        </div>

        {/* Cinematic image band */}
        <motion.figure
          ref={bandRef}
          className="relative mt-20 overflow-hidden rounded-[2rem] lg:mt-28"
          initial={{ clipPath: "inset(12% 10% 12% 10% round 200px)", opacity: 0.3 }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0% round 32px)", opacity: 1 }}
          viewport={VIEWPORT}
          transition={{ duration: 1.6, ease: EASE }}
        >
          <div className="relative aspect-[16/10] sm:aspect-[21/9]">
            <motion.div style={{ y: bandY, scale: 1.18 }} className="absolute inset-0">
              <Image
                src={vision.image.src}
                alt={vision.image.alt}
                fill
                sizes="(min-width: 1440px) 1344px, 100vw"
                className="object-cover object-[30%_50%]"
              />
            </motion.div>
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,7,26,0.92),rgba(5,7,26,0.15)_55%,transparent),linear-gradient(90deg,rgba(184,116,63,0.25),transparent_50%)] mix-blend-normal" />
          </div>
          <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-10">
            <span className="text-display-md max-w-xl">
              Today&apos;s resource for a <span className="accent">brighter tomorrow.</span>
            </span>
            <span className="eyebrow text-cream/70">Solar Veedu · Madurai</span>
          </figcaption>
        </motion.figure>

        <div className="mt-24 grid gap-12 lg:mt-32 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="text-display-md">
              <WordReveal text="The {mission}" />
            </h3>
          </div>
          {shouldShow(vision.mission) ? (
            <Reveal className="lg:col-span-8" delay={0.1}>
              <p className="text-lead text-cream/90">{vision.mission}</p>
              {shouldShow(vision.goal) ? (
                <div className="glass mt-10 grid gap-3 rounded-3xl p-6 sm:grid-cols-[8rem_1fr] sm:gap-8 sm:p-8">
                  <h4 className="eyebrow pt-1 text-sun">The goal</h4>
                  <p className="leading-relaxed text-haze">{vision.goal}</p>
                </div>
              ) : null}
            </Reveal>
          ) : null}
        </div>

        {pillars.length ? (
          <ul className="mt-20 grid gap-5 md:grid-cols-3">
            {pillars.map((p, i) => {
              const Icon = icons[p.icon];
              return (
                <Reveal as="li" key={i} delay={i * 0.12}>
                  <SpotlightCard className="h-full p-8 sm:p-10">
                    <span className="bg-sunrise flex size-14 items-center justify-center rounded-2xl text-night shadow-[0_10px_30px_-10px_rgba(217,154,78,0.9)] transition-transform duration-700 ease-[var(--ease-expo)] group-hover/spot:rotate-[-8deg] group-hover/spot:scale-110">
                      <Icon aria-hidden className="size-6" strokeWidth={1.6} />
                    </span>
                    <span aria-hidden className="font-display absolute top-0 right-0 text-6xl font-semibold text-white/[0.04]">
                      0{i + 1}
                    </span>
                    <h4 className="font-display mt-10 text-xl font-medium tracking-tight">{p.title}</h4>
                    {shouldShow(p.text) ? <p className="mt-3 leading-relaxed text-haze">{p.text}</p> : null}
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
