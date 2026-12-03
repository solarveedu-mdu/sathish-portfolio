"use client";

import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type LenisRef = { current: Lenis | null };

const LenisContext = createContext<LenisRef>({ current: null });

const NAV_OFFSET = -72;

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger and Lenis
 * stay in lock-step. Disabled entirely for users who prefer reduced motion.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      autoRaf: false,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <LenisContext.Provider value={lenisRef}>{children}</LenisContext.Provider>;
}

/** Access the Lenis instance inside effects and event handlers (never during render). */
export const useLenisRef = () => useContext(LenisContext);

/** Smoothly scroll to an in-page anchor such as "#about". */
export function useScrollTo() {
  const lenisRef = useLenisRef();
  return useCallback(
    (hash: string) => {
      const target = document.querySelector<HTMLElement>(hash);
      if (!target) return;
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(target, { offset: hash === "#home" ? 0 : NAV_OFFSET, duration: 1.4 });
      } else {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      }
      history.replaceState(null, "", hash === "#home" ? window.location.pathname : hash);
      // Move focus for keyboard and screen-reader users without a second jump.
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    },
    [lenisRef],
  );
}

/** Pause or resume page scrolling (menus, lightbox). */
export function useScrollLock() {
  const lenisRef = useLenisRef();
  return useCallback(
    (locked: boolean) => {
      const lenis = lenisRef.current;
      if (lenis) {
        if (locked) lenis.stop();
        else lenis.start();
      }
      document.documentElement.style.overflow = locked ? "hidden" : "";
    },
    [lenisRef],
  );
}
