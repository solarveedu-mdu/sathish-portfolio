"use client";

import { motion } from "motion/react";
import { EASE, VIEWPORT } from "@/lib/animations";

type Token = { word: string; accent: boolean };

/** Split "Leading the {Future}" into words, remembering which are accented. */
const tokenize = (text: string): Token[] =>
  text
    .split(/(\{[^}]*\})/g)
    .filter(Boolean)
    .flatMap((part) => {
      const accent = part.startsWith("{") && part.endsWith("}");
      const body = accent ? part.slice(1, -1) : part;
      return body
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => ({ word, accent }));
    });

/**
 * Heading text that rises word by word out of a mask, with a slight blur and
 * rotation. `{braces}` render in the sunrise serif accent.
 * Pass `animate` to drive it from outside (e.g. after the preloader) instead
 * of on scroll.
 */
export function WordReveal({
  text,
  delay = 0,
  stagger = 0.06,
  animate,
  className,
}: {
  text: string;
  delay?: number;
  stagger?: number;
  animate?: boolean;
  className?: string;
}) {
  const tokens = tokenize(text);
  const controlled = animate !== undefined;

  return (
    <motion.span
      className={className}
      initial="hidden"
      {...(controlled
        ? { animate: animate ? "show" : "hidden" }
        : { whileInView: "show", viewport: VIEWPORT })}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {tokens.map((t, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className={`inline-block ${t.accent ? "accent pr-[0.08em]" : ""}`}
            variants={{
              hidden: { y: "110%", rotate: 6, opacity: 0, filter: "blur(8px)" },
              show: { y: "0%", rotate: 0, opacity: 1, filter: "blur(0px)" },
            }}
            transition={{ duration: 1.1, ease: EASE }}
          >
            {t.word}
          </motion.span>
          {i < tokens.length - 1 ? " " : null}
        </span>
      ))}
    </motion.span>
  );
}
