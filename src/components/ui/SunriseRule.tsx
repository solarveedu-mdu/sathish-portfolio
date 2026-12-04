"use client";

import { motion } from "motion/react";
import { EASE, VIEWPORT } from "@/lib/animations";
import { cn } from "@/lib/content";

/**
 * Signature under every section title: a gold horizon line that draws in,
 * with a small glowing sun gliding along it and settling at the end.
 * Mirrors the brush stroke under the hero heading so sections feel related.
 */
export function SunriseRule({ align = "left", className }: { align?: "left" | "center"; className?: string }) {
  const center = align === "center";
  return (
    <motion.div
      aria-hidden
      className={cn("relative mt-8 h-3 w-40 sm:w-48", center && "mx-auto", className)}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
    >
      {/* Horizon line */}
      <motion.span
        className={cn(
          "absolute top-1/2 left-0 h-px w-full -translate-y-1/2",
          center ? "origin-center" : "origin-left",
          center
            ? "bg-[linear-gradient(90deg,transparent,#E8B65F_30%,#F6DFA4_50%,#E8B65F_70%,transparent)]"
            : "bg-[linear-gradient(90deg,#E8B65F,#F6DFA4_55%,transparent)]",
        )}
        variants={{ hidden: { scaleX: 0, opacity: 0 }, show: { scaleX: 1, opacity: 1 } }}
        transition={{ duration: 1.2, ease: EASE, delay: 0.35 }}
      />
      {/* Travelling sun */}
      <motion.span
        className="absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#FFF4D6,#E8B65F_55%,#D99A4E)] shadow-[0_0_14px_3px_rgba(232,182,95,0.6)]"
        variants={{
          hidden: { left: center ? "50%" : "0%", opacity: 0 },
          show: { left: center ? "50%" : "62%", opacity: 1 },
        }}
        transition={{ duration: 1.4, ease: EASE, delay: 0.45 }}
      />
    </motion.div>
  );
}
