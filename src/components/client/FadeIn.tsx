"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * FadeIn — thin wrapper dla whileInView (poniżej foldu).
 * UWAGA: NIE używać na elemencie LCP (hero) — initial opacity:0 renderuje
 * się jako inline style w server HTML i blokuje LCP aż do hydratacji.
 * Źródło: zwiad technologiczny (case study 4.1s LCP).
 */
export function FadeIn({
  children,
  delay = 0,
  y = 16,
  className = "",
}: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
