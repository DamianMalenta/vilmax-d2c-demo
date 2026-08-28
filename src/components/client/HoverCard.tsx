"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import type { Product } from "@/lib/types";

interface HoverCardProps {
  product: Product;
  href: string;
}

/**
 * HoverCard — Smart Hover Cards dla PLP, styl editorial.
 * Najazd: płynny crossfade staging → packshot + subtelny zoom.
 * GPU-only (opacity + scale) — bez layout shift.
 */
export function HoverCard({ product, href }: HoverCardProps) {
  const firstVariant = product.variants[0];

  return (
    <Link
      href={href}
      className="group relative block aspect-[4/5] w-full overflow-hidden bg-mist"
    >
      <AnimatePresence mode="popLayout">
        {/* Domyślnie: aranżacja (hero_staging) */}
        <motion.div
          key="staging"
          initial={false}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={firstVariant.media.hero_staging}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        </motion.div>

        {/* Na hover: packshot */}
        <motion.div
          key="packshot"
          initial={false}
          animate={{ opacity: 0, scale: 1 }}
          exit={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 bg-paper"
        >
          <Image
            src={firstVariant.media.packshot}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Badge — minimalistyczny, top-left */}
      {product.badge && (
        <span className="absolute left-4 top-4 bg-paper px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-ink">
          {product.badge}
        </span>
      )}

      {/* Strzałka "zobacz" — pojawia się na hover, bottom-right */}
      <motion.div
        initial={false}
        animate={{ opacity: 0, y: 8 }}
        whileHover={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center bg-ink text-paper"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </motion.div>

      {/* Miniaturowe swatche — bottom-left, kwadratowe 16px */}
      <div className="absolute bottom-4 left-4 flex gap-1.5">
        {product.variants.slice(0, 5).map((v) => (
          <span
            key={v.sku}
            className="h-4 w-4 border border-paper/60"
            style={{ backgroundColor: v.swatch_color }}
            aria-hidden
          />
        ))}
        {product.variants.length > 5 && (
          <span className="text-[10px] font-medium text-paper">
            +{product.variants.length - 5}
          </span>
        )}
      </div>
    </Link>
  );
}
