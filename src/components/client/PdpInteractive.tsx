"use client";

import { Suspense, useEffect } from "react";
import Link from "next/link";
import { ProductGallery } from "./ProductGallery";
import { SwatchSelector } from "./SwatchSelector";
import { AddToCartButton } from "./AddToCartButton";
import { useVariantStore } from "@/store/variantStore";
import { SHOP_ENABLED, CONTACT } from "@/lib/shop-config";
import type { Product, ProductVariant } from "@/lib/types";

interface PdpInteractiveProps {
  product: Product;
}

/**
 * useActiveVariant — hook synchronizujący aktywny wariant między
 * galerią (lewa kolumna) a panelem decyzyjnym (prawa kolumna, sticky).
 * Stan w variantStore (Zustand) — wspólny dla obu instancji.
 */
function useActiveVariant(product: Product) {
  const activeVariantSku = useVariantStore((s) =>
    s.getActive(product.sku, product.variants[0].sku),
  );
  const setActive = useVariantStore((s) => s.setActive);

  const activeVariant =
    product.variants.find((v) => v.sku === activeVariantSku) ??
    product.variants[0];

  // Inicjalizuj store pierwszym wariantem
  useEffect(() => {
    if (!useVariantStore.getState().activeVariants[product.sku]) {
      setActive(product.sku, product.variants[0].sku);
    }
  }, [product.sku, product.variants, setActive]);

  return { activeVariant, setActive };
}

/**
 * PdpGallery — lewa kolumna (kaskada galerii + wideo 9:16).
 * Reaguje na zmianę wariantu z variantStore.
 */
export function PdpGallery({ product }: PdpInteractiveProps) {
  const { activeVariant } = useActiveVariant(product);

  return (
    <ProductGallery variant={activeVariant} productName={product.name} />
  );
}

/**
 * PdpPanel — prawa kolumna (swatche + CTA, sticky).
 * Klik swatcha aktualizuje variantStore → galeria się podmienia.
 */
export function PdpPanel({ product }: PdpInteractiveProps) {
  const { activeVariant, setActive } = useActiveVariant(product);

  const handleVariantChange = (variant: ProductVariant) => {
    setActive(product.sku, variant.sku);
  };

  return (
    <div className="mt-8 space-y-6">
      <Suspense fallback={null}>
        <SwatchSelector
          product={product}
          variants={product.variants}
          activeVariantSku={activeVariant.sku}
          onVariantChange={handleVariantChange}
        />
      </Suspense>

      {SHOP_ENABLED ? (
        <AddToCartButton product={product} variant={activeVariant} />
      ) : (
        <Link
          href={CONTACT.phoneHref}
          className="block w-full border border-ink py-4 text-center text-xs font-semibold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-ink hover:text-paper"
        >
          Zapytaj o realizację
        </Link>
      )}

      <div className="flex flex-wrap items-center gap-4 text-[10px] text-ash">
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-graphite" />
          Produkcja po zamówieniu
        </span>
        {SHOP_ENABLED && (
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-promo" />
            Dostawa z umówionym terminem
          </span>
        )}
      </div>
    </div>
  );
}
