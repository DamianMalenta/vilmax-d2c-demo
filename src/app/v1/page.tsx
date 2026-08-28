import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/server/Header";
import { TrustBadges } from "@/components/server/TrustBadges";
import { ProductCard } from "@/components/server/ProductCard";
import { FadeIn } from "@/components/client/FadeIn";
import { ShopComingSoon } from "@/components/server/ShopComingSoon";
import { products } from "@/lib/master-json";

/**
 * V1 "Classic" — prosty, czysty, klasyczny layout.
 * Wyśrodkowany hero, standard grid, trust badges.
 * Przypomina klasyczny szablon e-commerce (ale czysty i funkcjonalny).
 */
export default function V1HomePage() {
  const heroImage = products[0].variants[0].media.hero_staging;

  return (
    <>
      <Header variant="glass" version="v1" />

      {/* HERO — wyśrodkowany, klasyczny */}
      <section className="relative h-[90vh] w-full overflow-hidden">
        <Image
          src={heroImage}
          alt="Narożnik Lavena w beżowym bouclé"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/20 to-ink/30" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-paper/80">
            Make-to-Order · Produkcja Europa
          </p>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-paper md:text-5xl lg:text-6xl">
            Paryski design.
            <br />
            Bezkompromisowa wygoda.
          </h1>
          <p className="mt-6 max-w-lg text-sm text-paper/80 md:text-base">
            Meble tapicerowane klasy premium, szyte na zamówienie.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/v1/kategoria/narozniki"
              className="bg-paper px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-mist"
            >
              Przeglądaj narożniki
            </Link>
            <Link
              href="/v1/kategoria/sofy"
              className="border border-paper/60 px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-paper transition-colors hover:bg-paper/10"
            >
              Zobacz sofy
            </Link>
          </div>
        </div>
      </section>

      <TrustBadges variant="dark" />

      {/* Wyróżnione kolekcje — standard grid 3-col */}
      <section className="mx-auto max-w-[1600px] px-6 py-16 md:px-12">
        <FadeIn>
          <h2 className="mb-10 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
            Wyróżnione kolekcje
          </h2>
        </FadeIn>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {products.map((product, i) => (
            <FadeIn key={product.sku} delay={i * 0.1}>
              <ProductCard product={product} version="v1" />
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Dlaczego Vilmax — 3 kolumny */}
      <section className="bg-offwhite px-6 py-16 md:px-12">
        <div className="mx-auto max-w-[1600px]">
          <FadeIn>
            <h2 className="mb-10 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
              Dlaczego Vilmax?
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <FadeIn delay={0.1}>
              <div className="border border-line bg-paper p-6">
                <h3 className="text-lg font-semibold text-ink">
                  Compositing Engine
                </h3>
                <p className="mt-2 text-sm text-graphite">
                  Mebel komponowany w fotorealistycznym wnętrzu z algorytmicznym
                  cieniem kontaktowym.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="border border-line bg-paper p-6">
                <h3 className="text-lg font-semibold text-ink">
                  Wideo 9:16 Reels
                </h3>
                <p className="mt-2 text-sm text-graphite">
                  Płynne wideo prezentujące ruch światła na meblu. Format 9:16.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="border border-line bg-paper p-6">
                <h3 className="text-lg font-semibold text-ink">
                  Make-to-Order
                </h3>
                <p className="mt-2 text-sm text-graphite">
                  Każdy mebel szyty na zamówienie. Wybierz tkaninę i kolor.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <ShopComingSoon variant="light" />

      {/* Footer */}
      <footer className="bg-ink px-6 py-12 text-paper md:px-12">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex flex-col justify-between gap-8 md:flex-row">
            <div>
              <p className="text-xl font-extrabold tracking-[0.2em]">VILMAX</p>
              <p className="mt-2 max-w-xs text-xs text-paper/60">
                Meble tapicerowane klasy premium. Make-to-Order. Produkcja Europa.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8 md:grid-cols-3">
              <div>
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-paper/60">
                  Kolekcje
                </p>
                <ul className="space-y-2 text-xs text-paper/80">
                  <li><Link href="/v1/kategoria/narozniki" className="hover:text-paper">Narożniki</Link></li>
                  <li><Link href="/v1/kategoria/sofy" className="hover:text-paper">Sofy</Link></li>
                  <li><Link href="/v1/kategoria/lozka" className="hover:text-paper">Łóżka</Link></li>
                </ul>
              </div>
              <div>
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-paper/60">
                  Pomoc
                </p>
                <ul className="space-y-2 text-xs text-paper/80">
                  <li>Dostawa</li>
                  <li>Zwroty 30 dni</li>
                  <li>Gwarancja 2 lata</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-10 border-t border-paper/10 pt-6 text-[10px] text-paper/40">
            © 2026 Vilmax. Demo D2C — V1 Classic.
          </div>
        </div>
      </footer>
    </>
  );
}
