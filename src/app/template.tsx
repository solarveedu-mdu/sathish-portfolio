"use client";

import { motion } from "motion/react";
import { EASE } from "@/lib/animations";

/**
 * Page transition: each route fades in on navigation.
 * Opacity only — a transform here would break `position: fixed` descendants.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
