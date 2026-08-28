"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * Template — page transitions per nawigacji.
 * template.tsx remountuje per nawigacja (NIE layout.tsx który persists).
 * AnimatePresence mode="wait" + key={pathname}.
 * Rezerwacja min-height (CSS var) — inaczej CLS skacze przed animacją exit.
 * Źródło: zwiad technologiczny (Nayan Kyada — Without Layout Shift).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [minHeight, setMinHeight] = useState("100dvh");

  // Rezerwuj miejsce po pierwszym render — zapobiega CLS
  useEffect(() => {
    setMinHeight("auto");
  }, []);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.18, ease: "easeInOut" }}
        style={{ minHeight }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
