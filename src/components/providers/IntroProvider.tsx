"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { settings } from "@/data/portfolio";

type IntroState = {
  /** True once the loading screen has finished and the hero may animate in. */
  ready: boolean;
  markReady: () => void;
};

const IntroContext = createContext<IntroState>({ ready: true, markReady: () => {} });

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(!settings.showPreloader);
  const markReady = useCallback(() => setReady(true), []);
  const value = useMemo(() => ({ ready, markReady }), [ready, markReady]);
  return <IntroContext.Provider value={value}>{children}</IntroContext.Provider>;
}

export const useIntro = () => useContext(IntroContext);
