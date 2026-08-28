"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { products } from "@/lib/master-json";

export function CartDrawer() {
  const { lines, isOpen, close, setQuantity, remove, totalPrice, totalCount } =
    useCartStore();
  const pathname = usePathname();
  const version = pathname.split("/")[1] || "v2";

  // Cross-sell: produkty NIE w koszyku (pierwsze 2)
  const cartSkus = new Set(lines.map((l) => l.productSku));
  const crossSell = products.filter((p) => !cartSkus.has(p.sku)).slice(0, 2);

  return (
    <>
      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
            className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-[2px]"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Drawer — slide-out z prawej (transform x:100%→0, GPU) */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            key="cart-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 z-50 flex h-[100dvh] w-full max-w-md flex-col bg-paper"
            role="dialog"
            aria-label="Koszyk"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-ink">
                Koszyk ({totalCount()})
              </h2>
              <button
                onClick={close}
                aria-label="Zamknij koszyk"
                className="text-ash transition-colors hover:text-ink"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M5 5l10 10M15 5L5 15"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </button>
            </div>

            {/* Lines */}
            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <p className="text-sm text-ash">Koszyk jest pusty</p>
                <Link
                  href={`/${version}/kategoria/narozniki`}
                  onClick={close}
                  className="mt-6 inline-block border border-ink px-6 py-3 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:bg-ink hover:text-paper"
                >
                  Przeglądaj kolekcję
                </Link>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto px-6 py-4">
                {lines.map((line) => (
                  <div
                    key={line.variantSku}
                    className="flex gap-4 border-b border-line py-4"
                  >
                    <div className="relative h-24 w-20 flex-shrink-0 overflow-hidden bg-mist">
                      <Image
                        src={line.heroImage}
                        alt={line.productName}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <p className="text-[10px] uppercase tracking-wider text-ash">
                        {line.collection}
                      </p>
                      <p className="text-sm font-medium text-ink">
                        {line.productName}
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        <span
                          className="h-3 w-3 rounded-full border border-line"
                          style={{ backgroundColor: line.swatchColor }}
                          aria-hidden
                        />
                        <span className="text-xs text-graphite">
                          {line.colorName}
                        </span>
                      </div>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center border border-line">
                          <button
                            onClick={() =>
                              setQuantity(line.variantSku, line.quantity - 1)
                            }
                            className="px-2 py-1 text-sm text-graphite transition-colors hover:bg-mist"
                            aria-label="Zmniejsz ilość"
                          >
                            −
                          </button>
                          <span className="px-3 py-1 text-sm tabular-nums text-ink">
                            {line.quantity}
                          </span>
                          <button
                            onClick={() =>
                              setQuantity(line.variantSku, line.quantity + 1)
                            }
                            className="px-2 py-1 text-sm text-graphite transition-colors hover:bg-mist"
                            aria-label="Zwiększ ilość"
                          >
                            +
                          </button>
                        </div>
                        <span className="text-sm font-semibold tabular-nums text-ink">
                          {(line.price * line.quantity).toLocaleString("pl-PL")} zł
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => remove(line.variantSku)}
                      className="self-start text-ash transition-colors hover:text-promo"
                      aria-label={`Usuń ${line.productName}`}
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path
                          d="M4 4l8 8M12 4L4 12"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                      </svg>
                    </button>
                  </div>
                ))}

                {/* Cross-sell */}
                {crossSell.length > 0 && (
                  <div className="mt-6">
                    <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-ash">
                      Uzupełnij salon
                    </p>
                    <div className="space-y-3">
                      {crossSell.map((p) => {
                        const firstVariant = p.variants[0];
                        return (
                          <Link
                            key={p.sku}
                            href={`/${version}/produkt/${p.sku}`}
                            onClick={close}
                            className="flex gap-3 border border-line p-2 transition-colors hover:bg-offwhite"
                          >
                            <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden bg-mist">
                              <Image
                                src={firstVariant.media.packshot}
                                alt={p.name}
                                fill
                                sizes="64px"
                                className="object-cover"
                              />
                            </div>
                            <div className="flex flex-col justify-center">
                              <p className="text-[9px] uppercase tracking-wider text-ash">
                                {p.collection}
                              </p>
                              <p className="text-xs font-medium text-ink">
                                {p.name}
                              </p>
                              <p className="text-xs font-semibold text-ink">
                                {p.base_price.toLocaleString("pl-PL")} zł
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Footer — suma + CTA */}
            {lines.length > 0 && (
              <div className="border-t border-line px-6 py-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider text-ash">
                    Suma
                  </span>
                  <span className="text-lg font-bold tabular-nums text-ink">
                    {totalPrice().toLocaleString("pl-PL")} zł
                  </span>
                </div>
                <p className="mt-1 text-[10px] text-ash">
                  Wysyłka i podatki naliczane na etapie checkout (demo)
                </p>
                <button
                  className="mt-4 w-full bg-ink py-4 text-xs font-semibold uppercase tracking-[0.2em] text-paper transition-colors hover:bg-charcoal"
                  disabled
                >
                  Przejdź do checkout (demo)
                </button>
              </div>
            )}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
