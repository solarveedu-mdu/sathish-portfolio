"use client";

import { useRef } from "react";
import { ArrowUp } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { company, contact, profile, site } from "@/data/portfolio";
import { visibleNavigation as navigation } from "@/lib/sections";
import { useScrollTo } from "@/components/providers/SmoothScroll";
import { EASE, VIEWPORT } from "@/lib/animations";
import { isFilled } from "@/lib/content";
import { FacebookIcon, InstagramIcon, LinkedInIcon } from "./ui/Icons";
import { LogoBadge } from "./ui/Logo";
import { Magnetic } from "./ui/Magnetic";

const WORDMARK = "SOLAR VEEDU".split("");

export function Footer() {
  const scrollTo = useScrollTo();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  // The sun sets behind the wordmark as the reader reaches the end.
  const sunY = useTransform(scrollYProgress, [0.2, 1], ["-34%", "-6%"]);
  const sunGlow = useTransform(scrollYProgress, [0.2, 1], [1, 0.75]);

  const socials = [
    { label: "LinkedIn", href: contact.linkedin, icon: LinkedInIcon },
    { label: "Instagram", href: contact.instagram, icon: InstagramIcon },
    { label: "Facebook", href: contact.facebook, icon: FacebookIcon },
  ].filter((s) => isFilled(s.href));

  return (
    <footer ref={ref} className="relative overflow-hidden bg-night pt-24 pb-10">
      <div className="container-x relative z-10">
        <div className="grid gap-12 border-b border-white/10 pb-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <LogoBadge className="size-20 ring-2 ring-sun/40" />
            <p className="mt-6 max-w-sm leading-relaxed text-haze">
              The personal portfolio of {profile.displayName}, {profile.designation} of {company.name} — smart,
              reliable and sustainable solar solutions from {company.headquarters}.
            </p>
            <p className="mt-4 text-sm text-haze/70">{company.address}</p>
          </div>
          <nav aria-label="Footer" className="md:col-span-4">
            <p className="eyebrow text-haze">Navigate</p>
            <ul className="mt-6 grid grid-cols-2 gap-y-3">
              {navigation.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(n.href);
                    }}
                    className="group inline-flex items-center gap-0 text-cream/80 transition-all duration-500 hover:gap-2 hover:text-sun"
                  >
                    <span aria-hidden className="h-px w-0 bg-sun transition-all duration-500 group-hover:w-4" />
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="eyebrow text-haze">Elsewhere</p>
            <ul className="mt-6 space-y-3">
              <li>
                <a href={company.url} target="_blank" rel="noopener noreferrer" className="text-cream/80 transition-colors hover:text-sun">
                  solarveedu.com<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-cream/80 transition-colors hover:text-sun"
                  >
                    <s.icon className="size-4" />
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Sunset behind the monumental wordmark */}
      <div aria-hidden className="relative mt-6 overflow-hidden select-none [mask-image:linear-gradient(to_bottom,transparent,#000_30%)]">
        <motion.div
          style={{ y: sunY, opacity: sunGlow }}
          className="pointer-events-none absolute top-0 left-1/2 size-[min(70vw,760px)] -translate-x-1/2"
        >
          <div className="sun-rays absolute -inset-[25%] animate-spin-slower" />
          <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle_at_50%_35%,#F6DFA4,#D99A4E_45%,#B8743F_80%)] opacity-80" />
          <div className="absolute inset-[5%] rounded-full bg-[radial-gradient(circle,rgba(184,116,63,0.45),transparent_70%)] blur-3xl" />
        </motion.div>

        <div className="relative overflow-hidden pt-[12vw]">
          <motion.p
            className="font-display relative flex justify-center text-[11.5vw] leading-[0.85] font-semibold tracking-[-0.06em] whitespace-nowrap"
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            transition={{ staggerChildren: 0.05 }}
          >
            {WORDMARK.map((l, i) => (
              <motion.span
                key={i}
                className="inline-block bg-gradient-to-b from-cream to-cream/10 bg-clip-text text-transparent"
                variants={{ hidden: { y: "100%", opacity: 0 }, show: { y: "0%", opacity: 1 } }}
                transition={{ duration: 1.2, ease: EASE }}
              >
                {l === " " ? " " : l}
              </motion.span>
            ))}
          </motion.p>
          {/* Horizon */}
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-night via-night/80 to-transparent" />
        </div>
        <div className="h-px bg-gradient-to-r from-transparent via-sun/60 to-transparent" />
      </div>

      <div className="container-x relative z-10 mt-10 flex flex-col-reverse items-start justify-between gap-6 text-sm text-haze sm:flex-row sm:items-center">
        <p>
          © {site.copyrightYear} {isFilled(profile.name) ? profile.displayName : company.name}. All rights reserved.
        </p>
        <Magnetic>
          <button
            type="button"
            onClick={() => scrollTo("#home")}
            className="group inline-flex items-center gap-3 transition-colors hover:text-sun"
          >
            Back to sunrise
            <span className="flex size-12 items-center justify-center rounded-full border border-white/15 transition-all duration-500 group-hover:border-transparent group-hover:bg-sunrise group-hover:text-night">
              <ArrowUp aria-hidden className="size-4 transition-transform duration-500 group-hover:-translate-y-1" />
            </span>
          </button>
        </Magnetic>
      </div>
    </footer>
  );
}
