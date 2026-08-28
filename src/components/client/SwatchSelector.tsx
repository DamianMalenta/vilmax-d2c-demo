"use client";

import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useVariantStore } from "@/store/variantStore";
import type { Product, ProductVariant } from "@/lib/types";

interface SwatchSelectorProps {
  product: Product;
  variants: ProductVariant[];
  activeVariantSku: string;
  onVariantChange: (variant: ProductVariant) => void;
}

/**
 * SwatchSelector — The Swatch UX.
 * Kliknięcie wariantu uruchamia Shallow Routing — natychmiastowa podmiana
 * galerii i wideo bez twardego odświżania strony.
 *
 * Implementacja: window.history.pushState (App Router nie ma shallow:true).
 * useSearchParams() w Client Component podchwytuje zmianę — bez re-rendera
 * Server Component (bez refetcha danych).
 *
 * Kształt: kołowe (border-radius 50%) per zwiad wizualny §5.3 — PDP używa
 * kołowych swatchy (przyjazne, decyzja zakupowa).
 */
export function SwatchSelector({
  product,
  variants,
  activeVariantSku,
  onVariantChange,
}: SwatchSelectorProps) {
  const setActive = useVariantStore((s) => s.setActive);
  const searchParams = useSearchParams();

  // Sync z URL — gdy użytkownik wejdzie z ?variant=SKU
  useEffect(() => {
    const urlVariant = searchParams.get("variant");
    if (urlVariant) {
      const v = variants.find((x) => x.sku === urlVariant);
      if (v && v.sku !== activeVariantSku) {
        setActive(product.sku, v.sku);
        onVariantChange(v);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const handleSelect = (variant: ProductVariant) => {
    setActive(product.sku, variant.sku);
    onVariantChange(variant);

    // Shallow routing — aktualizuj URL bez re-rendera Server Component
    const params = new URLSearchParams(searchParams.toString());
    params.set("variant", variant.sku);
    window.history.replaceState(null, "", `?${params.toString()}`);
  };

  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-ash">
          Kolor
        </span>
        <span className="text-xs font-medium text-ink">
          {variants.find((v) => v.sku === activeVariantSku)?.color_name}
        </span>
      </div>
      <div className="flex flex-wrap gap-3">
        {variants.map((variant) => {
          const isActive = variant.sku === activeVariantSku;
          return (
            <motion.button
              key={variant.sku}
              onClick={() => handleSelect(variant)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="relative h-9 w-9 rounded-full border transition-all"
              style={{
                backgroundColor: variant.swatch_color,
                borderColor: isActive ? "var(--color-ink)" : "var(--color-line)",
                borderWidth: isActive ? "2px" : "1px",
              }}
              aria-label={`${variant.color_name} — ${variant.fabric_type}`}
              aria-pressed={isActive}
              title={`${variant.color_name} — ${variant.fabric_type}`}
            >
              {isActive && (
                <motion.span
                  layoutId="swatch-ring"
                  className="absolute -inset-1 rounded-full border border-ink"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
      <p className="mt-3 text-[10px] text-ash">
        {
          variants.find((v) => v.sku === activeVariantSku)?.fabric_type
        }
      </p>
    </div>
  );
}
