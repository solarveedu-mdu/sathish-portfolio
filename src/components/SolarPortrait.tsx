"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { profile, company } from "@/data/portfolio";
import { EASE } from "@/lib/animations";
import { useFinePointer, usePrefersReducedMotion } from "@/lib/hooks";
import { SmartImage } from "./ui/SmartImage";

/** Seconds — must match the .scan-photo / .scan-line CSS animations. */
const REVEAL = 1.8;
const REVEAL_DELAY = 0.35;

/**
 * Hero portrait.
 * 1. Reveal: a glowing gold scan line rises up the frame, uncovering the
 *    photo as it climbs, while the photo settles from a slight zoom.
 * 2. Hover (desktop): the card tilts smoothly toward the pointer, a soft gold
 *    glare follows it, and the photo shifts the opposite way for depth.
 * 3. Idle: a gentle band of light passes across the photo now and then.
 * Touch and reduced-motion users get the still portrait.
 */
export function SolarPortrait({ ready }: { ready: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const reduce = usePrefersReducedMotion();
  const interactive = fine && !reduce;

  // Pointer position inside the card, 0–1 (0.5 = centre).
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 140, damping: 20, mass: 0.6 };
  const rotateY = useSpring(useTransform(px, [0, 1], [-9, 9]), spring);
  const rotateX = useSpring(useTransform(py, [0, 1], [7, -7]), spring);
  const photoX = useSpring(useTransform(px, [0, 1], ["2%", "-2%"]), spring);
  const photoY = useSpring(useTransform(py, [0, 1], ["2%", "-2%"]), spring);
  const glareX = useTransform(px, (v) => `${v * 100}%`);
  const glareY = useTransform(py, (v) => `${v * 100}%`);
  const glareOpacity = useSpring(0, spring);
  const glare = useMotionTemplate`radial-gradient(520px circle at ${glareX} ${glareY}, rgba(246,223,164,0.32), transparent 55%)`;

  const onMove = (e: React.PointerEvent) => {
    if (!interactive || !cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
    glareOpacity.set(1);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
    glareOpacity.set(0);
  };

  return (
    <figure className="relative mx-auto w-full max-w-[23rem] sm:max-w-[26rem] lg:mr-0 lg:ml-auto lg:max-w-[30rem]">
      {/* Sun behind the portrait */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-[18%] -right-[22%] size-[85%]"
        initial={{ opacity: 0, y: 80, scale: 0.7 }}
        animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ duration: 2.4, ease: EASE }}
      >
        <div className="sun-rays absolute -inset-1/3 animate-spin-slower" />
        <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle_at_40%_40%,#F6DFA4,#D99A4E_50%,#B8743F_78%,transparent_80%)] opacity-90" />
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(217,154,78,0.5),transparent_70%)] blur-2xl" />
      </motion.div>

      {/* Card — tilts toward the pointer */}
      <motion.div
        ref={cardRef}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={interactive ? { rotateX, rotateY, transformPerspective: 1100 } : undefined}
        className="relative"
        initial={{ opacity: 0, y: 40 }}
        animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1.2, ease: EASE, delay: 0.1 }}
      >
        <div className="relative rounded-[1.6rem] bg-[linear-gradient(145deg,rgba(246,223,164,0.55),rgba(255,255,255,0.08)_35%,rgba(61,107,255,0.25)_70%,rgba(246,223,164,0.35))] p-px shadow-[0_60px_120px_-40px_rgba(0,0,0,0.95)]">
          <div
            className="relative overflow-hidden rounded-[calc(1.6rem-1px)] bg-night"
            style={{ aspectRatio: `${profile.portrait.width} / ${profile.portrait.height}` }}
          >
            {/* Photo, uncovered from the bottom up */}
            <div className={`scan-photo absolute inset-0 ${ready ? "is-revealing" : ""}`}>
              <motion.div
                className="absolute -inset-[3%]"
                style={interactive ? { x: photoX, y: photoY } : undefined}
              >
                <motion.div
                  className="absolute inset-0"
                  initial={{ scale: 1.18 }}
                  animate={ready ? { scale: 1 } : {}}
                  transition={{ duration: REVEAL + 0.8, ease: EASE, delay: REVEAL_DELAY }}
                >
                  <SmartImage
                    src={profile.portrait.src}
                    alt={profile.portrait.alt}
                    fill
                    preload
                    sizes="(min-width: 1024px) 30rem, (min-width: 640px) 26rem, 92vw"
                    quality={85}
                    className="object-cover object-[50%_20%]"
                  />
                </motion.div>
              </motion.div>
            </div>

            {/* Gold scan line riding the edge of the reveal */}
            <div aria-hidden className={`scan-line pointer-events-none absolute inset-0 ${ready ? "is-revealing" : ""}`}>
              <span className="absolute inset-x-0 bottom-0 block">
                <span className="absolute inset-x-0 -top-px h-[3px] bg-[linear-gradient(90deg,transparent,#F6DFA4_20%,#fff_50%,#F6DFA4_80%,transparent)] shadow-[0_0_24px_6px_rgba(232,182,95,0.75)]" />
                <span className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[rgba(232,182,95,0.28)] to-transparent" />
              </span>
            </div>

            {/* Idle light sweep, hover glare and a soft base shade */}
            <div aria-hidden className="solar-glint pointer-events-none absolute inset-0" />
            {interactive ? (
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-0 mix-blend-soft-light"
                style={{ background: glare, opacity: glareOpacity }}
              />
            ) : null}
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-night/85 via-night/30 to-transparent" />
          </div>
        </div>
      </motion.div>

      {/* Spec plate */}
      <motion.figcaption
        className="relative z-10 -mt-16 ml-4 w-[86%] max-w-[21rem] rounded-2xl border border-white/10 bg-night/90 p-4 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:-mt-20 sm:-ml-8 sm:p-5"
        initial={{ opacity: 0, y: 24 }}
        animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: EASE, delay: REVEAL_DELAY + REVEAL - 0.3 }}
      >
        <span className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
          <span className="font-display text-lg leading-tight font-semibold tracking-tight text-cream sm:text-xl">
            {profile.displayName}
          </span>
          <span className="bg-sunrise flex size-7 shrink-0 items-center justify-center rounded-full text-xs text-night" aria-hidden>
            ☀
          </span>
        </span>
        <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 font-mono text-[10.5px] tracking-[0.12em] uppercase">
          <dt className="text-haze">Role</dt>
          <dd className="text-cream/90">{profile.designation}</dd>
          <dt className="text-haze">Company</dt>
          <dd className="text-sun">{profile.company}</dd>
          <dt className="text-haze">Base</dt>
          <dd className="text-cream/90">{company.headquarters}</dd>
        </dl>
      </motion.figcaption>
    </figure>
  );
}
