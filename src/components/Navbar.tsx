"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { profile, contact } from "@/data/portfolio";
import { visibleNavigation as navigation } from "@/lib/sections";
import { useScrollLock, useScrollTo } from "@/components/providers/SmoothScroll";
import { useIntro } from "@/components/providers/IntroProvider";
import { EASE, EASE_IN_OUT } from "@/lib/animations";
import { cn, isFilled } from "@/lib/content";
import { FacebookIcon, LinkedInIcon, InstagramIcon } from "./ui/Icons";
import { Logo } from "./ui/Logo";
import { Magnetic } from "./ui/Magnetic";

export function Navbar() {
  const { ready } = useIntro();
  const scrollTo = useScrollTo();
  const lockScroll = useScrollLock();
  const { scrollY } = useScroll();

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const [hovered, setHovered] = useState<string | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    // A hover highlight must not outlive scrolling (the bar can slide away under the pointer).
    setHovered(null);
    setHidden(y > 480 && y > prev && !open);
  });

  // Highlight the section currently in the middle of the viewport.
  useEffect(() => {
    const sections = navigation
      .map((n) => document.querySelector<HTMLElement>(n.href))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Mobile menu: lock scroll, close on Escape, manage focus.
  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const button = menuButton.current;
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
      button?.focus();
    };
  }, [open, lockScroll]);

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    // Let the menu begin closing before the scroll starts.
    window.setTimeout(() => scrollTo(href), open ? 350 : 0);
  };

  const pill = hovered ?? active;

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4"
        initial={{ y: -120, opacity: 0 }}
        animate={{ y: ready ? (hidden ? -120 : 0) : -120, opacity: ready ? 1 : 0 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <nav aria-label="Primary" className="container-x">
          <div
            className={cn(
              "mx-auto flex items-center justify-between gap-4 rounded-full transition-all duration-700 ease-[var(--ease-expo)]",
              scrolled || open
                ? "h-[3.75rem] max-w-[1180px] border border-white/10 bg-night/[0.93] pr-1.5 pl-2 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl"
                : "h-[4.25rem] max-w-[1440px] border border-transparent pr-0 pl-0",
            )}
          >
            {/* Brand: logo + personal name */}
            <a
              href="#home"
              onClick={go("#home")}
              className="group relative z-10 flex min-w-0 items-center gap-2.5 sm:gap-3"
              aria-label={`${profile.displayName}, ${profile.company} — back to top`}
            >
              <Logo
                priority
                className={cn(
                  "transition-all duration-700 ease-[var(--ease-expo)] group-hover:-rotate-2",
                  scrolled || open ? "h-10 sm:h-11" : "h-10 sm:h-12",
                )}
              />
              <span aria-hidden className="hidden h-8 w-px bg-white/15 sm:block" />
              <span className="block min-w-0 leading-tight">
                <span className="block truncate text-[14px] font-semibold tracking-[-0.02em] text-cream sm:text-[15px]">{profile.displayName}</span>
                <span className="block font-mono text-[9px] tracking-[0.14em] whitespace-nowrap text-sun/80 uppercase sm:text-[9.5px] sm:tracking-[0.22em]">
                  Founder · {profile.company}
                </span>
              </span>
            </a>

            {/* Links */}
            <ul className="hidden items-center gap-0.5 lg:flex" onPointerLeave={() => setHovered(null)}>
              {navigation.map((item) => {
                const isActive = active === item.href;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={go(item.href)}
                      onPointerEnter={() => setHovered(item.href)}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "relative flex flex-col items-center rounded-full px-4 py-2.5 text-[13.5px] font-medium tracking-[-0.005em] transition-colors duration-300",
                        isActive || pill === item.href ? "text-cream" : "text-haze hover:text-cream",
                      )}
                    >
                      {pill === item.href ? (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-full bg-white/[0.07] ring-1 ring-white/10"
                          transition={{ type: "spring", stiffness: 400, damping: 34 }}
                        />
                      ) : null}
                      <span className="relative">{item.label}</span>
                      {isActive ? (
                        <motion.span
                          layoutId="nav-dot"
                          className="bg-sunrise absolute bottom-1 size-1 rounded-full shadow-[0_0_8px_rgba(232,182,95,0.9)]"
                          transition={{ type: "spring", stiffness: 400, damping: 34 }}
                        />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* CTA + menu */}
            <div className="flex items-center gap-2">
              <span className="hidden sm:block">
                <Magnetic strength={0.25}>
                  <a
                    href="#contact"
                    onClick={go("#contact")}
                    className="bg-sunrise shine group inline-flex h-11 items-center gap-2.5 rounded-full pr-1.5 pl-5 text-[13px] font-semibold text-night shadow-[0_10px_30px_-12px_rgba(217,154,78,0.9)] transition-shadow duration-500 hover:shadow-[0_14px_40px_-10px_rgba(217,154,78,1)]"
                  >
                    <span className="relative z-10">Let&apos;s talk</span>
                    <span className="relative z-10 flex size-8 items-center justify-center rounded-full bg-night text-sun transition-transform duration-500 ease-[var(--ease-expo)] group-hover:rotate-45">
                      <ArrowUpRight aria-hidden className="size-4" />
                    </span>
                  </a>
                </Magnetic>
              </span>
              <button
                ref={menuButton}
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className="relative z-10 flex size-11 items-center justify-center rounded-full bg-white/[0.06] ring-1 ring-white/15 lg:hidden"
              >
                <span className="relative block h-3 w-5">
                  <span
                    className={cn(
                      "absolute left-0 h-[1.5px] w-5 rounded bg-cream transition-all duration-500",
                      open ? "top-1.5 rotate-45" : "top-0",
                    )}
                  />
                  <span
                    className={cn(
                      "absolute left-0 h-[1.5px] rounded bg-cream transition-all duration-500",
                      open ? "top-1.5 w-5 -rotate-45" : "top-3 w-3",
                    )}
                  />
                </span>
              </button>
            </div>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 flex flex-col overflow-hidden bg-night pt-24 lg:hidden"
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(150% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.8, ease: EASE_IN_OUT }}
          >
            <div aria-hidden className="pointer-events-none absolute -right-40 -bottom-40 size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(217,154,78,0.35),transparent_65%)] blur-2xl" />
            <div aria-hidden className="stars pointer-events-none absolute inset-0" />
            <nav aria-label="Mobile" className="container-x relative flex flex-1 flex-col justify-center">
              <ul className="space-y-1">
                {navigation.map((item, i) => (
                  <li key={item.href} className="overflow-hidden">
                    <motion.a
                      ref={i === 0 ? firstLink : undefined}
                      href={item.href}
                      onClick={go(item.href)}
                      className="font-display group flex items-baseline gap-4 py-1.5 text-[clamp(2rem,9vw,3.4rem)] leading-tight font-semibold tracking-tight"
                      initial={{ y: "100%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "100%" }}
                      transition={{ duration: 0.7, ease: EASE, delay: 0.2 + i * 0.06 }}
                    >
                      <span className="font-mono text-xs text-sun">0{i + 1}</span>
                      <span className={cn("transition-colors", active === item.href ? "text-sun" : "group-hover:text-sun")}>
                        {item.label}
                      </span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="container-x relative flex items-center justify-between border-t border-white/10 py-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.6 } }}
              exit={{ opacity: 0 }}
            >
              <span className="eyebrow text-haze">{profile.location}</span>
              <div className="flex gap-4 text-haze">
                {isFilled(contact.linkedin) ? (
                  <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <LinkedInIcon className="size-5" />
                  </a>
                ) : null}
                {isFilled(contact.instagram) ? (
                  <a href={contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    <InstagramIcon className="size-5" />
                  </a>
                ) : null}
                {isFilled(contact.facebook) ? (
                  <a href={contact.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                    <FacebookIcon className="size-5" />
                  </a>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
