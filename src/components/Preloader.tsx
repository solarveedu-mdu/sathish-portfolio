"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion } from "motion/react";
import { useIntro } from "@/components/providers/IntroProvider";
import { EASE, EASE_IN_OUT } from "@/lib/animations";
import { settings } from "@/data/portfolio";

const SESSION_KEY = "sv-intro-seen";
const DURATION = 2.1;
const LETTERS = "SOLAR VEEDU".split("");

/**
 * Branded loading screen: a sun rises over a horizon with spinning rays while
 * a counter runs, then the night collapses into the sun to reveal the page.
 * Shown once per browser session, skipped for reduced motion.
 */
export function Preloader() {
  const { markReady } = useIntro();
  const [visible, setVisible] = useState(settings.showPreloader);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!settings.showPreloader) return;

    const root = document.documentElement;
    const finish = () => {
      root.style.overflow = "";
      setVisible(false);
      markReady();
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === "1";
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* storage unavailable — show the intro */
    }

    if (seen || reduce) {
      const id = requestAnimationFrame(finish);
      return () => cancelAnimationFrame(id);
    }

    root.style.overflow = "hidden";
    const controls = animate(0, 100, {
      duration: DURATION,
      ease: EASE_IN_OUT,
      onUpdate: (v) => {
        if (countRef.current) countRef.current.textContent = String(Math.round(v)).padStart(3, "0");
        if (barRef.current) barRef.current.style.transform = `scaleX(${v / 100})`;
      },
      onComplete: () => {
        window.setTimeout(finish, 300);
      },
    });

    return () => {
      controls.stop();
      root.style.overflow = "";
    };
  }, [markReady]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="preloader"
          role="status"
          aria-label="Loading"
          className="preloader-failsafe fixed inset-0 z-[100] flex flex-col overflow-hidden bg-night text-cream"
          initial={{ clipPath: "circle(150% at 50% 52%)" }}
          exit={{ clipPath: "circle(0% at 50% 52%)" }}
          transition={{ duration: 1.2, ease: EASE_IN_OUT }}
        >
          <div aria-hidden className="stars absolute inset-0" />
          <div className="container-x relative flex flex-1 flex-col items-center justify-center">
            <div className="relative size-64 sm:size-80">
              {/* Rays */}
              <motion.div
                aria-hidden
                className="sun-rays absolute -inset-1/2 animate-spin-slow"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: DURATION, ease: EASE }}
              />
              <svg viewBox="0 0 240 240" className="absolute inset-0" aria-hidden>
                <defs>
                  <linearGradient id="pl-sun" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F6DFA4" />
                    <stop offset="55%" stopColor="#D99A4E" />
                    <stop offset="100%" stopColor="#B8743F" />
                  </linearGradient>
                  <clipPath id="pl-horizon">
                    <rect x="0" y="0" width="240" height="150" />
                  </clipPath>
                  <filter id="pl-glow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="10" />
                  </filter>
                </defs>
                <g clipPath="url(#pl-horizon)">
                  <motion.circle
                    cx="120"
                    r="58"
                    fill="#D99A4E"
                    opacity="0.6"
                    filter="url(#pl-glow)"
                    initial={{ cy: 230 }}
                    animate={{ cy: 140 }}
                    transition={{ duration: DURATION, ease: EASE }}
                  />
                  <motion.circle
                    cx="120"
                    r="50"
                    fill="url(#pl-sun)"
                    initial={{ cy: 230 }}
                    animate={{ cy: 140 }}
                    transition={{ duration: DURATION, ease: EASE }}
                  />
                  {/* Solar-panel stripes across the sun */}
                  {[0, 1, 2].map((i) => (
                    <motion.rect
                      key={i}
                      x="60"
                      width="120"
                      height="3"
                      fill="#05071a"
                      initial={{ y: 240 }}
                      animate={{ y: 128 + i * 8 }}
                      transition={{ duration: DURATION, ease: EASE, delay: 0.05 * i }}
                    />
                  ))}
                </g>
                <motion.line
                  x1="10"
                  x2="230"
                  y1="150"
                  y2="150"
                  stroke="#8FB0FF"
                  strokeWidth="1.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.1, ease: EASE }}
                />
              </svg>
            </div>

            <p className="font-display mt-6 flex text-2xl font-semibold tracking-[0.18em] sm:text-3xl" aria-hidden>
              {LETTERS.map((l, i) => (
                <span key={i} className="inline-block overflow-hidden">
                  <motion.span
                    className={`inline-block ${i > 5 ? "text-sun" : ""}`}
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.9, ease: EASE, delay: 0.4 + i * 0.05 }}
                  >
                    {l === " " ? " " : l}
                  </motion.span>
                </span>
              ))}
            </p>
            <span className="sr-only">Solar Veedu</span>
          </div>

          <div className="container-x relative pb-8">
            <div className="flex items-end justify-between text-haze">
              <span className="eyebrow">Today&apos;s resource for a brighter tomorrow</span>
              <span className="font-display text-4xl font-light tabular-nums text-cream sm:text-6xl" aria-hidden>
                <span ref={countRef}>000</span>
              </span>
            </div>
            <span className="mt-4 block h-px w-full bg-white/10">
              <span ref={barRef} className="bg-sunrise block h-full origin-left scale-x-0" />
            </span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
