"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { profile, achievements } from "@/data/portfolio";
import { useIntro } from "@/components/providers/IntroProvider";
import { useScrollTo } from "@/components/providers/SmoothScroll";
import { EASE } from "@/lib/animations";
import { useFinePointer, usePrefersReducedMotion } from "@/lib/hooks";
import { CtaLink } from "./ui/CtaLink";
import { Counter } from "./ui/Counter";
import { WordReveal } from "./ui/WordReveal";
import { SolarPortrait } from "./SolarPortrait";
import { SolarClock } from "./SolarClock";

/** First three verified headline figures (from solarveedu.com). */
const stats = achievements.stats.filter((s) => s.verified && s.value !== null).slice(0, 3);

export function Hero() {
  const { ready } = useIntro();
  const scrollTo = useScrollTo();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-16%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);

  /* Ambient motion is desktop-pointer only and off for reduced motion. */
  const reduce = usePrefersReducedMotion();
  const fine = useFinePointer();
  const ambient = ready && !reduce;

  /* Cursor spotlight: a soft light that trails the pointer across the hero. */
  const mx = useMotionValue(-1000);
  const my = useMotionValue(-1000);
  const smx = useSpring(mx, { stiffness: 90, damping: 22, mass: 0.8 });
  const smy = useSpring(my, { stiffness: 90, damping: 22, mass: 0.8 });
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${smx}px ${smy}px, rgba(246,223,164,0.07), transparent 65%)`;
  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!fine || reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  /* Slow, endless drift for the two background lights. */
  const drift = (x: number[], y: number[], duration: number) =>
    ambient
      ? { animate: { x, y }, transition: { duration, repeat: Infinity, repeatType: "mirror" as const, ease: "easeInOut" as const } }
      : {};

  return (
    <section
      id="home"
      ref={ref}
      aria-labelledby="hero-title"
      onPointerMove={onPointerMove}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-night pt-24"
    >
      {/* ---------- Backdrop ---------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="stars absolute inset-0" />

        {/* Sun (warm) and sky (panel blue) lights, drifting slowly */}
        <motion.div style={{ y: glowY }} className="absolute top-[-30%] right-[-20%] size-[75vw] max-w-[1100px]">
          <motion.div
            {...drift([0, -40, 20], [0, 30, -10], 18)}
            className="size-full rounded-full bg-[radial-gradient(circle,rgba(217,154,78,0.22),rgba(184,116,63,0.06)_40%,transparent_65%)] blur-2xl"
          />
        </motion.div>
        <motion.div
          {...drift([0, 50, -20], [0, -30, 15], 22)}
          className="absolute bottom-[-35%] left-[-25%] size-[70vw] rounded-full bg-[radial-gradient(circle,rgba(61,107,255,0.24),transparent_62%)] blur-3xl"
        />

        {/* Architectural grid: fine vertical lines that draw down on load */}
        <div className="container-x absolute inset-0 hidden lg:block">
          <div className="relative size-full">
            {[0, 50, 100].map((left, i) => (
              <motion.span
                key={left}
                className="absolute top-0 h-full w-px origin-top bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.05)_20%,rgba(255,255,255,0.05)_80%,transparent)]"
                style={{ left: `${left}%` }}
                initial={{ scaleY: 0 }}
                animate={ready ? { scaleY: 1 } : {}}
                transition={{ duration: 1.6, ease: EASE, delay: 0.1 + i * 0.08 }}
              />
            ))}
          </div>
        </div>

        {/* Cursor spotlight */}
        {fine && !reduce ? <motion.div className="absolute inset-0" style={{ background: spotlight }} /> : null}

        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night to-transparent" />
      </div>

      <div className="container-x relative grid flex-1 grid-cols-1 items-center gap-16 pt-8 pb-10 lg:grid-cols-12 lg:gap-8 lg:py-10">
        {/* ---------- Copy ---------- */}
        <motion.div style={{ y: textY, opacity: fade }} className="order-1 lg:col-span-7">
          <motion.p
            className="eyebrow inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] py-2 pr-4 pl-3 whitespace-nowrap text-haze backdrop-blur max-sm:text-[10px]! max-sm:tracking-[0.16em]!"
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

          {/* Size capped a little below text-display-xl so the hero fits one screen */}
          <h1
            id="hero-title"
            className="text-display-xl mt-8 text-balance"
            style={{ fontSize: "clamp(2.6rem, 5vw, 5rem)" }}
          >
            <span className="sr-only">
              {profile.displayName}, {profile.designation} of {profile.company}.{" "}
            </span>
            {profile.headline.map((line, i) => {
              const last = i === profile.headline.length - 1;
              return (
                <span key={i} className="block">
                  <span className="relative inline-block">
                    <WordReveal text={line} animate={ready} delay={0.35 + i * 0.22} stagger={0.08} />
                    {/* Gold brush stroke that draws itself under the accent words */}
                    {last ? (
                      <svg
                        aria-hidden
                        viewBox="0 0 300 20"
                        preserveAspectRatio="none"
                        className="pointer-events-none absolute right-[2%] -bottom-[0.02em] left-[22%] h-[0.22em] overflow-visible"
                      >
                        <defs>
                          <linearGradient id="hero-stroke" x1="0" x2="1">
                            <stop offset="0" stopColor="#F6DFA4" stopOpacity="0.2" />
                            <stop offset="0.35" stopColor="#E8B65F" />
                            <stop offset="1" stopColor="#D99A4E" stopOpacity="0.9" />
                          </linearGradient>
                        </defs>
                        <motion.path
                          d="M3 15 C 70 6, 150 3, 297 9"
                          fill="none"
                          stroke="url(#hero-stroke)"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          vectorEffect="non-scaling-stroke"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={ready ? { pathLength: 1, opacity: 1 } : {}}
                          transition={{ duration: 1.3, ease: EASE, delay: 1.15 }}
                        />
                      </svg>
                    ) : null}
                  </span>
                </span>
              );
            })}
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

          {/* Verified figures — big numbers, hairline dividers */}
          <div className="relative mt-12 max-w-xl">
          {/* Gold line sweeping across the top border */}
          <motion.span
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 z-10 h-px w-2/3 origin-left bg-[linear-gradient(90deg,#E8B65F,rgba(232,182,95,0))]"
            initial={{ scaleX: 0 }}
            animate={ready ? { scaleX: 1 } : {}}
            transition={{ duration: 1.4, ease: EASE, delay: 1.2 }}
          />
          <motion.dl
            className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10"
            initial="hidden"
            animate={ready ? "show" : "hidden"}
            transition={{ staggerChildren: 0.08, delayChildren: 1.25 }}
          >
            {stats.map((s) => (
              <motion.div
                key={s.label}
                variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.7, ease: EASE }}
                className="flex flex-col gap-1 px-3 pt-6 first:pl-0 sm:px-4"
              >
                <dt className="text-xs leading-snug text-haze sm:text-sm">{s.label}</dt>
                {/* order-first: number on top, so numbers align even when labels wrap */}
                <dd className="order-first font-display text-[1.65rem] leading-none font-semibold tracking-tight text-cream sm:text-4xl">
                  <Counter value={s.value ?? 0} prefix={s.prefix} suffix={s.suffix} />
                </dd>
              </motion.div>
            ))}
          </motion.dl>
          </div>
        </motion.div>

        {/* ---------- Portrait (scroll parallax + gentle idle float) ---------- */}
        <motion.div style={{ y: portraitY }} className="order-2 lg:col-span-5">
          <motion.div
            {...(ambient
              ? {
                  animate: { y: [0, -10, 0] },
                  transition: { duration: 7, repeat: Infinity, ease: "easeInOut" as const, delay: 2.4 },
                }
              : {})}
          >
            <SolarPortrait ready={ready} />
          </motion.div>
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
