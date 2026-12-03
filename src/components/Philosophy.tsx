"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { philosophy } from "@/data/portfolio";
import { EASE } from "@/lib/animations";
import { cn, shouldShow, visibleItems } from "@/lib/content";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { SpotlightCard } from "./ui/SpotlightCard";

const AUTO_ADVANCE_MS = 8000;

export function Philosophy() {
  const principles = visibleItems(philosophy.principles, (p) => p.title);
  const quotes = visibleItems(philosophy.quotes, (q) => q.text);
  const reduce = usePrefersReducedMotion();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (quotes.length < 2 || paused || reduce) return;
    const id = window.setInterval(() => setCurrent((c) => (c + 1) % quotes.length), AUTO_ADVANCE_MS);
    return () => window.clearInterval(id);
  }, [quotes.length, paused, reduce]);

  if (!principles.length && !quotes.length) return null;

  const step = (dir: 1 | -1) => setCurrent((c) => (c + dir + quotes.length) % quotes.length);
  const quote = quotes[current];

  return (
    <section id="philosophy" aria-labelledby="philosophy-title" className="section-y relative overflow-hidden bg-night">
      <div aria-hidden className="pointer-events-none absolute -right-40 bottom-0 size-[40rem] rounded-full bg-[radial-gradient(circle,rgba(184,116,63,0.18),transparent_65%)] blur-2xl" />
      <div className="container-x relative">
        <SectionHeading
          id="philosophy-title"
          index="06"
          label="Leadership Philosophy"
          title="The principles {behind every installation.}"
        />

        {principles.length ? (
          <ol className="mt-20 grid gap-5 md:grid-cols-2 lg:mt-24">
            {principles.map((p, i) => (
              <Reveal as="li" key={i} delay={(i % 2) * 0.12} y={60}>
                <SpotlightCard className={cn("h-full p-8 sm:p-10", (i === 0 || i === 3) && "md:min-h-[19rem]")}>
                  <div className="flex h-full flex-col justify-between gap-12">
                    <div className="flex items-start justify-between">
                      <span className="font-display text-outline text-7xl leading-none font-semibold text-sun/50 transition-colors duration-700 group-hover/spot:text-sun sm:text-8xl">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        aria-hidden
                        className="flex size-11 items-center justify-center rounded-full border border-white/10 text-sun transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover/spot:rotate-180"
                      >
                        ✺
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-medium tracking-tight">{p.title}</h3>
                      {shouldShow(p.text) ? <p className="mt-3 max-w-md leading-relaxed text-haze">{p.text}</p> : null}
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </ol>
        ) : null}

        {quote ? (
          <figure
            className="relative mt-24 border-t border-white/15 pt-16 lg:mt-32"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            aria-roledescription="carousel"
            aria-label="Quotes"
          >
            <span aria-hidden className="accent absolute -top-2 left-0 text-[9rem] leading-none opacity-30 sm:text-[12rem]">
              &ldquo;
            </span>
            <div className="relative min-h-[14rem] sm:min-h-[12rem]" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
                  transition={{ duration: 0.8, ease: EASE }}
                >
                  <blockquote className="max-w-5xl font-serif text-[clamp(1.9rem,4.2vw,4rem)] leading-[1.1] italic">
                    {quote.text}
                  </blockquote>
                  {shouldShow(quote.context) ? (
                    <figcaption className="eyebrow mt-8 text-gold">{quote.context}</figcaption>
                  ) : null}
                </motion.div>
              </AnimatePresence>
            </div>

            {quotes.length > 1 ? (
              <div className="mt-12 flex items-center gap-6">
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous quote"
                    className="flex size-12 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-gold hover:text-gold"
                  >
                    <ArrowLeft aria-hidden className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next quote"
                    className="flex size-12 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-gold hover:text-gold"
                  >
                    <ArrowRight aria-hidden className="size-4" />
                  </button>
                </div>
                <div className="flex gap-2">
                  {quotes.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setCurrent(i)}
                      aria-label={`Show quote ${i + 1}`}
                      aria-current={i === current ? "true" : undefined}
                      className="flex h-6 items-center"
                    >
                      <span
                        className={cn(
                          "block h-px transition-all duration-700",
                          i === current ? "w-12 bg-gold" : "w-6 bg-white/30",
                        )}
                      />
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </figure>
        ) : null}
      </div>
    </section>
  );
}
