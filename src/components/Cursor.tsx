"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useFinePointer, usePrefersReducedMotion } from "@/lib/hooks";

type CursorMode = "default" | "link" | "view";

/** Desktop-only cursor: a precise dot plus a trailing gold ring. */
export function Cursor() {
  const fine = useFinePointer();
  const reduce = usePrefersReducedMotion();
  const enabled = fine && !reduce;

  const [mode, setMode] = useState<CursorMode>("default");
  const [shown, setShown] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 380, damping: 32, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setShown(true);
    };
    const over = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor], a, button, select, label, [role='button']",
      );
      if (!el) return setMode("default");
      setMode(el.dataset.cursor === "view" ? "view" : "link");
    };
    const leave = () => setShown(false);

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const ringSize = mode === "view" ? 96 : mode === "link" ? 64 : 38;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90]">
      <motion.div
        className="absolute top-0 left-0 flex items-center justify-center rounded-full border border-sun/70 shadow-[0_0_30px_rgba(217,154,78,0.35)]"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: shown ? 1 : 0,
          backgroundColor: mode === "view" ? "rgba(232,182,95,0.95)" : mode === "link" ? "rgba(232,182,95,0.12)" : "rgba(232,182,95,0)",
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.span
          className="eyebrow text-[10px] tracking-[0.2em] text-night"
          animate={{ opacity: mode === "view" ? 1 : 0 }}
        >
          View
        </motion.span>
      </motion.div>
      <motion.div
        className="bg-sunrise absolute top-0 left-0 size-2 rounded-full shadow-[0_0_12px_3px_rgba(217,154,78,0.8)]"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: shown && mode !== "view" ? 1 : 0 }}
      />
    </div>
  );
}
