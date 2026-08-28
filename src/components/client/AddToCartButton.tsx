"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useCartStore } from "@/store/cartStore";
import type { Product, ProductVariant } from "@/lib/types";

interface AddToCartButtonProps {
  product: Product;
  variant: ProductVariant;
  className?: string;
}

export function AddToCartButton({
  product,
  variant,
  className = "",
}: AddToCartButtonProps) {
  const add = useCartStore((s) => s.add);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    add({
      productSku: product.sku,
      productName: product.name,
      collection: product.collection,
      variantSku: variant.sku,
      colorName: variant.color_name,
      swatchColor: variant.swatch_color,
      price: product.base_price,
      heroImage: variant.media.hero_staging,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <motion.button
      onClick={handleAdd}
      whileTap={{ scale: 0.98 }}
      className={`w-full bg-ink py-4 text-xs font-semibold uppercase tracking-[0.2em] text-paper transition-colors hover:bg-charcoal disabled:opacity-50 ${className}`}
      aria-label={`Dodaj ${product.name} — ${variant.color_name} do koszyka`}
    >
      {added ? "Dodano do koszyka" : "Dodaj do koszyka"}
    </motion.button>
  );
}
