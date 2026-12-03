"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Thin sunrise-gradient bar at the top of the page that fills as you scroll. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="bg-sunrise fixed inset-x-0 top-0 z-[70] h-[3px] origin-left shadow-[0_0_14px_rgba(217,154,78,0.8)]"
    />
  );
}
