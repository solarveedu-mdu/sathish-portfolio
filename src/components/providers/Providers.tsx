"use client";

import { MotionConfig } from "motion/react";
import { IntroProvider } from "./IntroProvider";
import { SmoothScrollProvider } from "./SmoothScroll";

/** Client-side providers: reduced-motion aware animation config, intro state, smooth scroll. */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <IntroProvider>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </IntroProvider>
    </MotionConfig>
  );
}
