"use client";

import { useId, useRef } from "react";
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
import { HEX_PATH, blobMask } from "@/lib/blob";
import { SmartImage } from "./ui/SmartImage";

/** Seconds — must match the .scan-photo / .scan-line CSS animations. */
const REVEAL = 1.8;
const REVEAL_DELAY = 0.35;

const hexMask = blobMask(HEX_PATH);

/**
 * Hero portrait — "Solar Cell Hexagon".
 * - The photo sits in a large rounded hexagon, like a solar cell, with a
 *   fine gold edge.
 * - A small honeycomb of tiles clusters around it: a gold MNRE tile, a dark
 *   "Since 2016" tile and two outline accents. Tiles pop in one by one,
 *   then float gently on their own rhythms.
 * - Reveal: gold scan line rises up the photo. Hover (desktop): gentle tilt.
 * Touch and reduced-motion users get the still composition.
 */
export function SolarPortrait({ ready }: { ready: boolean }) {
  const edgeId = `hex-edge-${useId().replace(/:/g, "")}`;
  const cardRef = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const reduce = usePrefersReducedMotion();
  const interactive = fine && !reduce;
  const live = ready && !reduce;

  // Pointer position inside the card, 0–1 (0.5 = centre).
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 140, damping: 22, mass: 0.6 };
  const rotateY = useSpring(useTransform(px, [0, 1], [-6, 6]), spring);
  const rotateX = useSpring(useTransform(py, [0, 1], [5, -5]), spring);
  const glareX = useTransform(px, (v) => `${v * 100}%`);
  const glareY = useTransform(py, (v) => `${v * 100}%`);
  const glareOpacity = useSpring(0, spring);
  const glare = useMotionTemplate`radial-gradient(380px circle at ${glareX} ${glareY}, rgba(246,223,164,0.22), transparent 60%)`;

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

  const tileDelay = REVEAL_DELAY + REVEAL - 0.4;

  return (
    <figure className="relative mx-auto aspect-[0.866] w-full max-w-[19rem] sm:max-w-[23rem] lg:mr-10 lg:ml-auto lg:w-[min(28rem,54svh)] lg:max-w-none">
      {/* Warm sun glow behind the cell */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-[12%] bg-[radial-gradient(circle_at_50%_45%,rgba(232,182,95,0.24),rgba(217,154,78,0.06)_45%,transparent_68%)] blur-2xl"
      />

      {/* Faint large hex outline behind, slightly offset — depth layer */}
      <motion.svg
        aria-hidden
        viewBox="0 0 1 1"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 size-full translate-x-[7%] translate-y-[5%] overflow-visible"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 1.2, delay: 0.8 }}
      >
        <path d={HEX_PATH} fill="none" stroke="rgba(232,182,95,0.35)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      </motion.svg>

      {/* ---------- Main hexagon — tilts toward the pointer ---------- */}
      <motion.div
        ref={cardRef}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={interactive ? { rotateX, rotateY, transformPerspective: 1200 } : undefined}
        className="absolute inset-0"
        initial={{ opacity: 0, scale: 0.9, rotate: -8 }}
        animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : {}}
        transition={{ duration: 1.3, ease: EASE, delay: 0.1 }}
      >
        <div className="absolute inset-0 overflow-hidden bg-night-3" style={hexMask}>
          <div className={`scan-photo absolute inset-0 ${ready ? "is-revealing" : ""}`}>
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.18 }}
              animate={ready ? { scale: 1.04 } : {}}
              transition={{ duration: REVEAL + 0.8, ease: EASE, delay: REVEAL_DELAY }}
            >
              <SmartImage
                src={profile.portrait.src}
                alt={profile.portrait.alt}
                fill
                preload
                sizes="(min-width: 1024px) 28rem, (min-width: 640px) 23rem, 80vw"
                quality={85}
                className="object-cover object-[52%_14%]"
              />
            </motion.div>
          </div>

          {/* Gold scan line */}
          <div aria-hidden className={`scan-line pointer-events-none absolute inset-0 ${ready ? "is-revealing" : ""}`}>
            <span className="absolute inset-x-0 bottom-0 block">
              <span className="absolute inset-x-0 -top-px h-[2px] bg-[linear-gradient(90deg,transparent,#F6DFA4_20%,#fff_50%,#F6DFA4_80%,transparent)] shadow-[0_0_20px_5px_rgba(232,182,95,0.6)]" />
              <span className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[rgba(232,182,95,0.22)] to-transparent" />
            </span>
          </div>

          {/* Vignette + lower shade keep the face as the focus */}
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,transparent_45%,rgba(10,15,44,0.5)_100%)]" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-night/70 to-transparent" />

          {interactive ? (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 mix-blend-soft-light"
              style={{ background: glare, opacity: glareOpacity }}
            />
          ) : null}
        </div>

        {/* Gold edge on the hexagon */}
        <svg aria-hidden viewBox="0 0 1 1" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full overflow-visible">
          <defs>
            <linearGradient id={edgeId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#F6DFA4" stopOpacity="0.95" />
              <stop offset="0.5" stopColor="#E8B65F" stopOpacity="0.3" />
              <stop offset="1" stopColor="#D99A4E" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <path d={HEX_PATH} fill="none" stroke={`url(#${edgeId})`} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
        </svg>
      </motion.div>

      {/* ---------- Honeycomb tiles ---------- */}
      {/* Gold MNRE tile — upper left */}
      <HexTile ready={ready} float={live} delay={tileDelay} drift={-7} className="top-[12%] -left-[7%] w-[30%] sm:-left-[16%]">
        <div className="bg-sunrise absolute inset-0" style={hexMask} />
        <div className="relative flex h-full flex-col items-center justify-center text-center text-night">
          <svg viewBox="0 0 24 24" className="size-5 sm:size-6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
          <span className="mt-1 font-display text-sm leading-none font-bold sm:text-base">MNRE</span>
          <span className="mt-0.5 text-[9px] font-semibold tracking-[0.14em] uppercase sm:text-[10px]">Empanelled</span>
        </div>
      </HexTile>

      {/* Outline accent — upper right */}
      <HexTile ready={ready} float={live} delay={tileDelay + 0.15} drift={6} className="top-[2%] -right-[8%] w-[15%]" outline />

      {/* Dark "Since 2016" tile — lower right */}
      <HexTile ready={ready} float={live} delay={tileDelay + 0.3} drift={8} className="-right-[6%] bottom-[14%] w-[28%] sm:-right-[14%]">
        <div className="absolute inset-0 border border-white/10 bg-night/90 backdrop-blur-xl" style={hexMask} />
        <svg aria-hidden viewBox="0 0 1 1" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
          <path d={HEX_PATH} fill="none" stroke="rgba(232,182,95,0.55)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="relative flex h-full flex-col items-center justify-center text-center">
          <span className="text-[9px] tracking-[0.18em] text-haze uppercase sm:text-[10px]">Since</span>
          <span className="text-sunrise font-display text-xl leading-tight font-bold sm:text-2xl">2016</span>
        </div>
      </HexTile>

      {/* Small solid gold accent — lower left */}
      <HexTile ready={ready} float={live} delay={tileDelay + 0.45} drift={-5} className="bottom-[6%] -left-[4%] w-[10%]">
        <div className="absolute inset-0 bg-[linear-gradient(150deg,#F6DFA4,#D99A4E)] opacity-80" style={hexMask} />
      </HexTile>

      {/* ---------- Name pill under the cell ---------- */}
      <motion.figcaption
        className="absolute -bottom-6 left-1/2 z-10 flex w-max max-w-[95%] -translate-x-1/2 flex-col items-center rounded-2xl border border-white/10 bg-night/85 px-5 py-2.5 text-center shadow-[0_24px_50px_-20px_rgba(0,0,0,0.95)] backdrop-blur-xl"
        initial={{ opacity: 0, y: 16 }}
        animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: EASE, delay: REVEAL_DELAY + REVEAL - 0.2 }}
      >
        <span className="font-display text-base leading-tight font-semibold tracking-tight text-cream sm:text-lg">
          {profile.displayName}
        </span>
        <span className="text-xs leading-snug text-haze sm:text-[13px]">
          {profile.shortDesignation} · {company.name}
        </span>
      </motion.figcaption>
    </figure>
  );
}

/** A small honeycomb tile that pops in, then floats on its own rhythm. */
function HexTile({
  ready,
  float,
  delay,
  drift,
  className,
  outline,
  children,
}: {
  ready: boolean;
  float: boolean;
  delay: number;
  drift: number;
  className: string;
  outline?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <motion.div
      aria-hidden={!children || undefined}
      className={`absolute z-10 aspect-[0.866] ${className}`}
      initial={{ opacity: 0, scale: 0.4, rotate: -30 }}
      animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : {}}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      <motion.div
        className="relative size-full drop-shadow-[0_18px_28px_rgba(0,0,0,0.55)]"
        {...(float
          ? {
              animate: { y: [0, drift, 0] },
              transition: { duration: 5 + Math.abs(drift) / 3, repeat: Infinity, ease: "easeInOut" as const, delay: delay + 0.9 },
            }
          : {})}
      >
        {outline ? (
          <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
            <path d={HEX_PATH} fill="rgba(232,182,95,0.06)" stroke="rgba(246,223,164,0.8)" strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
          </svg>
        ) : null}
        {children}
      </motion.div>
    </motion.div>
  );
}
