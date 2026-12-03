"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { journey } from "@/data/portfolio";
import { cn, shouldShow, visibleItems } from "@/lib/content";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { SpotlightCard } from "./ui/SpotlightCard";

/** The sky arc the sun travels along, in the SVG's 1000×240 space. */
const ARC = "M 30 230 Q 500 -150 970 230";

export function LeadershipJourney() {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const arcRef = useRef<SVGPathElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const sunRef = useRef<SVGGElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const milestones = visibleItems(journey, (m) => m.year, (m) => m.position, (m) => m.organization);

  useEffect(() => {
    const pin = pinRef.current;
    const track = trackRef.current;
    const arc = arcRef.current;
    if (!pin || !track || !arc) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const total = arc.getTotalLength();
    const placeSun = (p: number) => {
      const pt = arc.getPointAtLength(p * total);
      sunRef.current?.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
      trailRef.current?.setAttribute("stroke-dashoffset", String(1 - p));
      if (skyRef.current) skyRef.current.style.opacity = String(Math.sin(p * Math.PI));
    };
    placeSun(0);

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => placeSun(self.progress),
        },
      });
    });
    return () => mm.revert();
  }, []);

  if (!milestones.length) return null;

  return (
    <section id="journey" aria-labelledby="journey-title" className="relative bg-night-2 pt-24 md:pt-32 lg:pt-40">
      <div className="container-x">
        <SectionHeading
          id="journey-title"
          index="02"
          label="Leadership Journey"
          title="Every chapter, {a step toward the sun.}"
          intro="From founding Solar Veedu in Madurai to leading an MNRE-empanelled solar company serving Tamil Nadu and Puducherry."
        />
      </div>

      <div ref={pinRef} className="relative overflow-hidden pt-12 pb-24 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:pt-0 lg:pb-0">
        {/* Warm sky that brightens as the sun climbs */}
        <div
          ref={skyRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_70%_60%_at_50%_10%,rgba(217,154,78,0.22),transparent_70%)] opacity-0 lg:block"
        />

        {/* Sun arc (desktop) */}
        <div aria-hidden className="pointer-events-none relative hidden lg:block">
          <svg viewBox="0 0 1000 240" className="mx-auto h-[24vh] w-[min(1200px,92vw)] overflow-visible">
            <defs>
              <linearGradient id="arc-grad" x1="0" x2="1">
                <stop offset="0%" stopColor="#3D6BFF" />
                <stop offset="50%" stopColor="#E8B65F" />
                <stop offset="100%" stopColor="#B8743F" />
              </linearGradient>
              <radialGradient id="arc-sun">
                <stop offset="0%" stopColor="#F6DFA4" />
                <stop offset="60%" stopColor="#D99A4E" />
                <stop offset="100%" stopColor="#B8743F" />
              </radialGradient>
              <filter id="arc-glow" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="12" />
              </filter>
            </defs>
            <path ref={arcRef} d={ARC} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" strokeDasharray="4 8" />
            <path
              ref={trailRef}
              d={ARC}
              fill="none"
              stroke="url(#arc-grad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset="1"
            />
            <line x1="0" x2="1000" y1="232" y2="232" stroke="rgba(143,176,255,0.35)" strokeWidth="1" />
            <g ref={sunRef}>
              <circle r="34" fill="#D99A4E" opacity="0.6" filter="url(#arc-glow)" />
              <circle r="18" fill="url(#arc-sun)" />
            </g>
          </svg>
        </div>

        {/* Milestones */}
        <ol
          ref={trackRef}
          className="container-x relative flex flex-col gap-6 lg:mt-10 lg:m-0! lg:w-max lg:max-w-none! lg:flex-row lg:items-start lg:gap-8 lg:px-[max(3rem,calc((100vw-1440px)/2+3rem))]!"
        >
          {/* Mobile track line */}
          <span aria-hidden className="absolute top-0 bottom-0 left-[calc(1.25rem+19px)] w-px bg-gradient-to-b from-sun via-flare to-volt sm:left-[calc(2rem+19px)] lg:hidden" />

          {milestones.map((m, i) => (
            <li
              key={i}
              className={cn("relative pl-14 lg:w-[30rem] lg:shrink-0 lg:pl-0", i % 2 === 1 && "lg:mt-16")}
            >
              <span
                aria-hidden
                className="bg-sunrise absolute top-8 left-[13px] size-3.5 rounded-full shadow-[0_0_20px_4px_rgba(217,154,78,0.6)] ring-4 ring-night-2 lg:hidden"
              />
              <Reveal>
                <SpotlightCard tilt={false} className="p-7 sm:p-9">
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-display text-[clamp(2.6rem,5vw,4.2rem)] leading-none font-semibold tracking-tight">
                      <span className="text-sunrise">{m.year}</span>
                    </p>
                    <span className="font-mono text-xs text-haze">
                      {String(i + 1).padStart(2, "0")} / {String(milestones.length).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-display mt-8 text-xl leading-snug font-medium tracking-tight sm:text-2xl">{m.position}</h3>
                  <p className="mt-2 text-haze">{m.organization}</p>
                  {shouldShow(m.achievement) ? (
                    <p className="mt-6 inline-flex rounded-full border border-sun/30 bg-sun/10 px-3.5 py-1.5 text-xs leading-relaxed font-medium text-sun">
                      {m.achievement}
                    </p>
                  ) : null}
                  {shouldShow(m.description) ? (
                    <p className="mt-5 leading-relaxed text-cream/70">{m.description}</p>
                  ) : null}
                </SpotlightCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
