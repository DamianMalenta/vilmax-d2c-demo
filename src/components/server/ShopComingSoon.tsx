import Link from "next/link";
import { SHOP_ENABLED, CONTACT } from "@/lib/shop-config";

/**
 * ShopComingSoon — dyskretna sekcja nad footerem.
 * Komunikat: "sklep online rusza wkrótce, tymczasem kontakt bezpośrednio".
 * Niewidoczna gdy SHOP_ENABLED=true (sklep aktywny = nie potrzebny).
 *
 * Styl: cienka sekcja, minimalistyczna, nie rozprasza warstwy wizerunkowej.
 */
export function ShopComingSoon({ variant = "light" }: { variant?: "light" | "dark" }) {
  if (SHOP_ENABLED) return null;

  const bgClass = variant === "dark" ? "bg-charcoal text-paper" : "bg-offwhite text-ink";
  const subTextClass = variant === "dark" ? "text-paper/50" : "text-graphite";
  const linkClass = variant === "dark"
    ? "border border-paper/30 text-paper hover:bg-paper/10"
    : "border border-ink text-ink hover:bg-ink hover:text-paper";

  return (
    <section className={`${bgClass} px-6 py-16 md:px-16 md:py-20`}>
      <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-ash">
            Sklep online — w przygotowaniu
          </p>
          <p className={`mt-3 max-w-md text-sm leading-relaxed ${subTextClass}`}>
            Tymczasem zapraszamy do kontaktu bezpośredniego.
            Każdy mebel szyty na zamówienie.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href={CONTACT.phoneHref}
            className={`px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-colors ${linkClass}`}
          >
            {CONTACT.phone}
          </Link>
          <Link
            href={CONTACT.emailHref}
            className={`px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-colors ${linkClass}`}
          >
            Napisz e-mail
          </Link>
        </div>
      </div>
    </section>
  );
}
