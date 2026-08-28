"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

/**
 * VersionSwitcher — floating, bottom-center, glassmorphism.
 * 3 pills: Classic / Editorial / Showroom.
 * Mobile-safe: compact padding, safe-area-inset, centered via wrapper (nie Framer transform).
 */
export function VersionSwitcher() {
  const pathname = usePathname();

  const currentVersion = pathname.split("/")[1] ?? "v2";

  const getPath = (version: string) => {
    const parts = pathname.split("/");
    parts[1] = version;
    return parts.join("/") || `/${version}`;
  };

  const versions = [
    { id: "v1", label: "Classic" },
    { id: "v2", label: "Editorial" },
    { id: "v3", label: "Showroom" },
  ];

  return (
    // Wrapper — centrowanie przez CSS (nie Framer transform, żeby nie nadpisywać)
    <div
      className="fixed left-1/2 z-[100] -translate-x-1/2"
      style={{
        bottom: "calc(env(safe-area-inset-bottom, 0px) + 1rem)",
      }}
    >
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center gap-0.5 rounded-full border border-ink/10 bg-paper/95 p-1 shadow-2xl backdrop-blur-xl"
      >
        {versions.map((v) => {
          const isActive = currentVersion === v.id;
          return (
            <Link
              key={v.id}
              href={getPath(v.id)}
              className="relative rounded-full px-3 py-2 text-[11px] font-semibold transition-colors sm:px-4"
              style={{
                color: isActive ? "#fff" : "#0b0b0c",
              }}
            >
              {isActive && (
                <motion.span
                  layoutId="version-pill"
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10 whitespace-nowrap">{v.label}</span>
            </Link>
          );
        })}
      </motion.div>
    </div>
  );
}
