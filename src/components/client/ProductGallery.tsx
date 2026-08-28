"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { LazyVideo } from "./LazyVideo";
import type { ProductVariant, VideoSource } from "@/lib/types";

interface ProductGalleryProps {
  variant: ProductVariant;
  productName: string;
}

type Slide =
  | { type: "image"; src: string; alt: string; label: string }
  | { type: "video"; sources: VideoSource[]; poster: string; alt: string; label: string };

/**
 * ProductGallery — kaskada galerii PDP (lewa kolumna, scrollowana).
 * - Pierwszy: hero_staging (duże, pełna szerokość)
 * - Drugi: wideo 9:16 (vertical reels, lazy + Intersection Observer, multi-source)
 * - Trzeci: packshot (czyste zdjęcie na białym)
 * - Czwarty (opcjonalny): fabric_closeup (zbliżenie tkaniny)
 */
export function ProductGallery({ variant, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const slides: Slide[] = [
    {
      type: "image",
      src: variant.media.hero_staging,
      alt: `${productName} — aranżacja we wnętrzu`,
      label: "Aranżacja",
    },
    {
      type: "video",
      sources: variant.media.video_reels,
      poster: variant.media.hero_staging,
      alt: `${productName} — reel 9:16`,
      label: "Reel 9:16",
    },
    {
      type: "image",
      src: variant.media.packshot,
      alt: `${productName} — packshot`,
      label: "Packshot",
    },
    ...(variant.media.fabric_closeup
      ? [{
          type: "image" as const,
          src: variant.media.fabric_closeup,
          alt: `${productName} — zbliżenie tkaniny`,
          label: "Tkanina",
        }]
      : []),
  ];

  const active = slides[activeIndex];

  return (
    <div className="flex flex-col gap-4">
      {/* Główny slide */}
      <AnimatePresence mode="wait">
        <motion.div
          key={variant.sku + "-" + activeIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="relative"
        >
          {active.type === "image" ? (
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-mist">
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-cover"
                priority={activeIndex === 0}
              />
            </div>
          ) : (
            <LazyVideo
              sources={active.sources}
              poster={active.poster}
              alt={active.alt}
              className="w-full"
              aspect="9/16"
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Thumbnail navigation */}
      <div className="grid grid-cols-4 gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.label + i}
            onClick={() => setActiveIndex(i)}
            className={`relative aspect-square overflow-hidden border transition-all ${
              activeIndex === i
                ? "border-ink"
                : "border-line opacity-60 hover:opacity-100"
            }`}
            aria-label={`Pokaż ${slide.label}`}
          >
            <Image
              src={slide.type === "video" ? slide.poster : slide.src}
              alt={slide.label}
              fill
              sizes="120px"
              className="object-cover"
            />
            {slide.type === "video" && (
              <span className="absolute inset-0 flex items-center justify-center bg-ink/30">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-paper">
                  <path d="M7 5l8 5-8 5V5z" fill="currentColor" />
                </svg>
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
