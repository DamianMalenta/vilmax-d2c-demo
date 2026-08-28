"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Header } from "@/components/server/Header";
import { FadeIn } from "@/components/client/FadeIn";
import { ShopComingSoon } from "@/components/server/ShopComingSoon";
import { products } from "@/lib/master-json";

/**
 * V3 "Showroom" — Hybrid Dark→Light Scroll.
 *
 * Sekcje:
 * 1. HERO (dark) — cinematic, gold accent #e8b04b, parallax, full-bleed
 * 2. TRANSITION (dark→light) — scroll-driven background morph, product reveal
 * 3. ROOM CONFIGURATOR (light) — zmiana tła wnętrza, lighting, immersive
 * 4. SWATCH SHOWCASE (light) — duże swatche, real-time preview
 * 5. CRAFT (dark) — dramatyczny powrót do ciemnego, Harmony Score
 * 6. CTA (dark) — końcowy
 *
 * Inspiracja: online_studio Director (DaVinci Resolve dark theme),
 * ScenePresets (editorial layouts), HarmonyScore (quality scoring).
 */
export default function V3HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroScroll, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(heroScroll, [0, 0.8], [1, 0]);
  const heroScale = useTransform(heroScroll, [0, 1], [1, 1.15]);

  const transitionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: transitionScroll } = useScroll({
    target: transitionRef,
    offset: ["start end", "end start"],
  });
  const morphBg = useTransform(
    transitionScroll,
    [0, 0.5, 1],
    ["#0b0b0c", "#1a1a1e", "#f5f3ef"]
  );
  const morphText = useTransform(
    transitionScroll,
    [0, 0.5, 1],
    ["#e8b04b", "#d4d4d8", "#0b0b0c"]
  );

  const lavena = products[0];
  const sidonie = products[1];
  const mara = products[2];

  return (
    <>
      <Header variant="glass" version="v3" />

      {/* ═══════════════════════════════════════════════════════════════════
          1. HERO (DARK) — cinematic, gold accent, parallax
          ═══════════════════════════════════════════════════════════════════ */}
      <section
        ref={heroRef}
        className="relative h-[100svh] w-full overflow-hidden bg-ink"
      >
        <motion.div style={{ y: heroY, scale: heroScale }} className="absolute inset-0">
          <Image
            src={lavena.variants[0].media.hero_staging}
            alt="Narożnik Lavena — showroom Vilmax"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/60" />

        <motion.div
          style={{ opacity: heroOpacity }}
          className="absolute inset-0 z-10 flex flex-col justify-end px-6 pb-20 md:px-16 md:pb-32"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-6 text-[11px] font-medium uppercase tracking-[0.5em]"
            style={{ color: "#e8b04b" }}
          >
            Showroom · Trzcianka · Wielkopolska
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="max-w-[16ch] text-[clamp(2.5rem,9vw,8rem)] font-extrabold leading-[0.9] tracking-[-0.03em] text-paper"
          >
            Wejdź
            <br />
            <span className="font-light italic" style={{ color: "#e8b04b" }}>
              do salonu
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-8 max-w-md text-sm text-paper/60 md:text-base"
          >
            Nie oglądasz mebli. Czujesz wnętrze. Przewiń, aby wejść do
            naszego showrooma — bez wychodzenia z domu.
          </motion.p>
        </motion.div>

        {/* Scroll cue — gold line */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        >
          <div className="h-16 w-px overflow-hidden bg-paper/20">
            <motion.div
              animate={{ y: [-64, 64] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="h-8 w-px"
              style={{ background: "#e8b04b" }}
            />
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          2. TRANSITION (DARK→LIGHT) — scroll-driven background morph
          ═══════════════════════════════════════════════════════════════════ */}
      <section
        ref={transitionRef}
        className="relative flex min-h-[120svh] items-center overflow-hidden"
      >
        <motion.div
          style={{ backgroundColor: morphBg }}
          className="absolute inset-0"
        />
        <div className="relative z-10 mx-auto max-w-[1600px] px-6 md:px-16">
          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
            <motion.div style={{ color: morphText }}>
              <p className="mb-6 text-[11px] font-bold uppercase tracking-[0.4em] opacity-60">
                Transition
              </p>
              <h2 className="text-[clamp(2rem,6vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.03em]">
                Z ciemności
                <br />
                <span className="font-light italic">do światła</span>
              </h2>
              <p className="mt-8 max-w-md text-sm opacity-70 md:text-base">
                Każdy mebel komponowany w fotorealistycznym wnętrzu. Zmieniamy
                pokój, światło, tkaninę — Ty czujesz atmosferę.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5] w-full overflow-hidden"
            >
              <Image
                src={sidonie.variants[0].media.hero_staging}
                alt="Sofa Sidonie — reveal"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-paper/10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          3. ROOM CONFIGURATOR (LIGHT) — immersive, zmiana tła wnętrza
          ═══════════════════════════════════════════════════════════════════ */}
      <RoomConfigurator product={lavena} />

      {/* ═══════════════════════════════════════════════════════════════════
          4. SWATCH SHOWCASE (LIGHT) — duże swatche, kolekcje
          ═══════════════════════════════════════════════════════════════════ */}
      <section className="bg-paper px-6 py-24 md:px-16 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <FadeIn>
            <p className="mb-6 text-[11px] font-bold uppercase tracking-[0.4em] text-ash">
              Tkaniny
            </p>
            <h2 className="text-[clamp(2rem,5vw,4rem)] font-extrabold leading-[0.95] tracking-[-0.02em] text-ink">
              Sześć faktur.
              <br />
              <span className="font-light italic">Nieskończone możliwości.</span>
            </h2>
          </FadeIn>

          <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {lavena.variants.map((variant, i) => (
              <FadeIn key={variant.sku} delay={i * 0.05}>
                <Link
                  href={`/v3/produkt/${lavena.sku}?variant=${variant.sku}`}
                  className="group block"
                >
                  <div
                    className="relative aspect-square w-full overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]"
                    style={{ backgroundColor: variant.swatch_color }}
                  >
                    <div className="absolute inset-0 flex items-end p-4">
                      <div className="w-full">
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-paper mix-blend-difference">
                          {variant.fabric_type}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-paper mix-blend-difference">
                          {variant.color_name}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          5. CRAFT (DARK) — Harmony Score, dramatyczny powrót
          ═══════════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-ink px-6 py-24 text-paper md:px-16 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <FadeIn>
            <p
              className="mb-6 text-[11px] font-bold uppercase tracking-[0.4em]"
              style={{ color: "#e8b04b" }}
            >
              Harmony Score
            </p>
            <h2 className="text-[clamp(2rem,6vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.03em]">
              Każdy detal
              <br />
              <span className="font-light italic" style={{ color: "#e8b04b" }}>
                ma znaczenie
              </span>
            </h2>
          </FadeIn>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            <FadeIn delay={0.1}>
              <CraftCard
                num="01"
                title="Completeness"
                score="50"
                desc="Czy scena ma wszystkie kanoniczne elementy — mebel, tło, światło, kompozycja."
              />
            </FadeIn>
            <FadeIn delay={0.2}>
              <CraftCard
                num="02"
                title="Polish"
                score="30"
                desc="Feather, shadow, scale, rotation — każdy parametr dopracowany, nie default."
              />
            </FadeIn>
            <FadeIn delay={0.3}>
              <CraftCard
                num="03"
                title="Consistency"
                score="20"
                desc="Wariancja shadow/feather w grupach tego samego typu — spójność wizualna."
              />
            </FadeIn>
          </div>

          {/* Score bar */}
          <FadeIn delay={0.4}>
            <div className="mt-16 border border-paper/10 p-8">
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.3em] text-paper/60">
                  Total Score
                </span>
                <span
                  className="text-[clamp(2rem,5vw,4rem)] font-extrabold tabular-nums"
                  style={{ color: "#e8b04b" }}
                >
                  92
                </span>
              </div>
              <div className="mt-4 h-1 w-full bg-paper/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "92%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full"
                  style={{ background: "#e8b04b" }}
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          6. CTA (DARK) — końcowy
          ═══════════════════════════════════════════════════════════════════ */}
      <section className="bg-charcoal px-6 py-32 text-paper md:px-16 md:py-48">
        <div className="mx-auto max-w-4xl text-center">
          <FadeIn>
            <h2 className="text-[clamp(2rem,7vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.03em]">
              Zaczynamy?
            </h2>
            <p className="mx-auto mt-8 max-w-lg text-sm text-paper/60 md:text-base">
              Wybierz mebel, tkaninę, kolor. Produkcja rozpoczyna się po
              złożeniu zamówienia. Dostawa z umówionym terminem.
            </p>
            <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/v3/kategoria/narozniki"
                className="group flex items-center gap-3 px-10 py-5 text-xs font-semibold uppercase tracking-[0.2em] text-ink transition-colors"
                style={{ background: "#e8b04b" }}
              >
                Wejdź do kolekcji
                <svg
                  width="28"
                  height="10"
                  viewBox="0 0 28 10"
                  fill="none"
                  className="transition-transform group-hover:translate-x-1"
                >
                  <path d="M0 5h26M22 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </Link>
              <Link
                href="/v3/kategoria/sofy"
                className="text-xs font-semibold uppercase tracking-[0.2em] text-paper/60 transition-colors hover:text-paper"
              >
                Zobacz sofy →
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink px-6 py-16 text-paper md:px-16">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="text-[clamp(1.5rem,3vw,2.5rem)] font-extrabold tracking-[0.15em]">
                VILMAX
              </p>
              <p className="mt-4 max-w-xs text-sm text-paper/50">
                Showroom immersyjny. Make-to-Order. Trzcianka.
              </p>
            </div>
            <div className="md:col-span-3 md:col-start-7">
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.3em] text-paper/40">
                Kolekcje
              </p>
              <ul className="space-y-3 text-sm text-paper/70">
                <li><Link href="/v3/kategoria/narozniki" className="hover:text-paper">Narożniki</Link></li>
                <li><Link href="/v3/kategoria/sofy" className="hover:text-paper">Sofy</Link></li>
                <li><Link href="/v3/kategoria/lozka" className="hover:text-paper">Łóżka</Link></li>
              </ul>
            </div>
            <div className="md:col-span-3">
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.3em] text-paper/40">
                Pomoc
              </p>
              <ul className="space-y-3 text-sm text-paper/70">
                <li>Dostawa z umówionym terminem</li>
                <li>Zwroty 30 dni</li>
                <li>Gwarancja 2 lata</li>
              </ul>
            </div>
          </div>
          <div className="mt-16 border-t border-paper/10 pt-8 text-[10px] text-paper/30">
            © 2026 Vilmax. Demo D2C — V3 Showroom.
          </div>
        </div>
      </footer>

      <ShopComingSoon variant="dark" />
    </>
  );
}

// ── Sub-components ──────────────────────────────────────────────────────

function CraftCard({
  num,
  title,
  score,
  desc,
}: {
  num: string;
  title: string;
  score: string;
  desc: string;
}) {
  return (
    <div className="border border-paper/10 p-8">
      <div className="flex items-baseline justify-between">
        <span className="text-[10px] font-bold tabular-nums text-paper/40">
          {num}
        </span>
        <span
          className="text-[clamp(2rem,4vw,3rem)] font-extrabold tabular-nums"
          style={{ color: "#e8b04b" }}
        >
          {score}
        </span>
      </div>
      <h3 className="mt-4 text-lg font-bold text-paper">{title}</h3>
      <p className="mt-3 text-sm text-paper/60">{desc}</p>
    </div>
  );
}

function RoomConfigurator({ product }: { product: typeof products[0] }) {
  const rooms = [
    { id: 0, label: "Salon dzienny", img: product.variants[0].media.hero_staging },
    { id: 1, label: "Apartament", img: products[1].variants[0].media.hero_staging },
    { id: 2, label: "Sypialnia", img: products[2].variants[0].media.hero_staging },
  ];

  return (
    <section className="bg-paper px-6 py-24 md:px-16 md:py-32">
      <div className="mx-auto max-w-[1600px]">
        <FadeIn>
          <p className="mb-6 text-[11px] font-bold uppercase tracking-[0.4em] text-ash">
            Room Configurator
          </p>
          <h2 className="text-[clamp(2rem,5vw,4rem)] font-extrabold leading-[0.95] tracking-[-0.02em] text-ink">
            Zmień pokój.
            <br />
            <span className="font-light italic">Czuj atmosferę.</span>
          </h2>
        </FadeIn>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-[2fr_1fr]">
          {/* Główny viewport — jak w online_studio Director */}
          <FadeIn>
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-mist lg:aspect-[16/9]">
              {rooms.map((room, i) => (
                <motion.div
                  key={room.id}
                  initial={false}
                  animate={{ opacity: i === 0 ? 1 : 0 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={room.img}
                    alt={room.label}
                    fill
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover"
                  />
                </motion.div>
              ))}
              {/* HUD overlay — jak ViewportPanel */}
              <div className="absolute left-6 top-6 flex items-center gap-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-paper">
                  Live Preview
                </span>
              </div>
              <div className="absolute bottom-6 left-6">
                <p className="text-[10px] uppercase tracking-[0.3em] text-paper/70">
                  {product.collection}
                </p>
                <p className="mt-1 text-2xl font-extrabold text-paper">
                  {product.name}
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Panel boczny — jak ScenographyPanel */}
          <FadeIn delay={0.15}>
            <div className="flex flex-col gap-6">
              <div className="border border-line p-6">
                <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.3em] text-ash">
                  Wybierz wnętrze
                </p>
                <div className="space-y-2">
                  {rooms.map((room, i) => (
                    <div
                      key={room.id}
                      className={`flex items-center justify-between border p-3 text-sm transition-colors ${
                        i === 0
                          ? "border-ink bg-ink text-paper"
                          : "border-line text-graphite hover:border-graphite"
                      }`}
                    >
                      <span className="font-medium">{room.label}</span>
                      <span className="text-[10px] tabular-nums opacity-60">
                        0{i + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-line p-6">
                <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.3em] text-ash">
                  Oświetlenie
                </p>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-graphite">Temperatura</span>
                    <span className="font-medium text-ink">2700K</span>
                  </div>
                  <div className="h-1 w-full bg-mist">
                    <div className="h-full w-1/3 bg-ink" />
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-graphite">Intensywność</span>
                    <span className="font-medium text-ink">68%</span>
                  </div>
                  <div className="h-1 w-full bg-mist">
                    <div className="h-full w-2/3 bg-ink" />
                  </div>
                </div>
              </div>

              <Link
                href={`/v3/produkt/${product.sku}`}
                className="group flex items-center justify-between bg-ink p-6 text-paper transition-colors hover:bg-charcoal"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                  Konfiguruj
                </span>
                <svg
                  width="24"
                  height="10"
                  viewBox="0 0 24 10"
                  fill="none"
                  className="transition-transform group-hover:translate-x-1"
                >
                  <path d="M0 5h22M19 1l3 3-3 3" stroke="currentColor" strokeWidth="1" />
                </svg>
              </Link>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
