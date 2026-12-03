"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Radio } from "lucide-react";
import { media, settings, type MediaType } from "@/data/portfolio";
import { EASE } from "@/lib/animations";
import { cn, isFilled } from "@/lib/content";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

const ORDER: MediaType[] = ["Interview", "Event", "Award", "Media Coverage", "Public Appearance"];

/** Only verified media items are ever rendered. */
export function Media() {
  const items = useMemo(() => media.filter((m) => m.verified && isFilled(m.title)), []);
  const types = ORDER.filter((t) => items.some((m) => m.type === t));
  const [filter, setFilter] = useState<MediaType | "All">("All");
  const shown = filter === "All" ? items : items.filter((m) => m.type === filter);

  if (!items.length && settings.hidePlaceholders) return null;

  return (
    <section id="media" aria-labelledby="media-title" className="section-y relative bg-ink">
      <div className="container-x">
        <SectionHeading
          id="media-title"
          index="07"
          label="Media & Recognition"
          title="In the {conversation.}"
          intro="Interviews, events, awards, media coverage and public appearances — published only once verified."
        />

        {items.length ? (
          <>
            {types.length > 1 ? (
              <div role="group" aria-label="Filter by type" className="mt-16 flex flex-wrap gap-2">
                {(["All", ...types] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setFilter(t)}
                    aria-pressed={filter === t}
                    className={cn(
                      "h-10 rounded-full border px-5 text-sm transition-colors duration-300",
                      filter === t
                        ? "border-amber bg-amber text-navy"
                        : "border-white/15 text-mist hover:border-white/40 hover:text-white",
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            ) : null}

            <ul className="mt-12 border-t border-white/10">
              <AnimatePresence initial={false} mode="popLayout">
                {shown.map((m) => {
                  const Row = (
                    <div className="grid gap-2 py-7 sm:grid-cols-[9rem_10rem_1fr_auto] sm:items-center sm:gap-8">
                      <span className="font-mono text-sm text-mist">{m.date}</span>
                      <span className="eyebrow text-gold">{m.type}</span>
                      <span>
                        <span className="block text-xl font-medium tracking-tight transition-colors group-hover:text-gold">
                          {m.title}
                        </span>
                        <span className="mt-1 block text-sm text-mist">{m.outlet}</span>
                      </span>
                      {isFilled(m.url) ? (
                        <ArrowUpRight aria-hidden className="hidden size-5 text-mist transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold sm:block" />
                      ) : (
                        <span />
                      )}
                    </div>
                  );
                  return (
                    <motion.li
                      key={`${m.title}-${m.date}`}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="group border-b border-white/10"
                    >
                      {isFilled(m.url) ? (
                        <a href={m.url} target="_blank" rel="noopener noreferrer" className="block">
                          {Row}
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      ) : (
                        Row
                      )}
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
          </>
        ) : (
          <Reveal className="mt-16 flex flex-col items-start gap-6 border border-dashed border-white/15 p-8 sm:flex-row sm:items-center sm:p-12">
            <Radio aria-hidden className="size-8 shrink-0 text-gold" strokeWidth={1.3} />
            <div>
              <p className="text-xl tracking-tight">Verified coverage will appear here.</p>
              <p className="mt-2 max-w-xl leading-relaxed text-mist">
                Interviews, events, awards and public appearances are added to this section once
                they have been confirmed. Add entries in <code className="font-mono text-sm text-gold">src/data/portfolio.ts</code>.
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
