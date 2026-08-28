import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/server/Header";
import { FadeIn } from "@/components/client/FadeIn";
import { fetchProductsByCategory, fetchCategory } from "@/lib/api";
import type { Product } from "@/lib/types";

export async function generateStaticParams() {
  return [{ slug: "narozniki" }, { slug: "sofy" }, { slug: "lozka" }];
}

/**
 * V3 PLP — dark cinematic, gold accent.
 * Duże karty z hover reveal, Harmony Score hint.
 */
export default async function V3CategoryPage({
  params,
}: PageProps<"/v3/kategoria/[slug]">) {
  const { slug } = await params;
  const [category, products] = await Promise.all([
    fetchCategory(slug),
    fetchProductsByCategory(slug),
  ]);

  if (!category) {
    return (
      <>
        <Header variant="glass" version="v3" />
        <div className="flex min-h-[60vh] flex-col items-center justify-center bg-ink px-6 pt-20 text-paper">
          <p className="text-sm text-paper/60">Kategoria nie znaleziona</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Header variant="glass" version="v3" />

      {/* HERO kategorii — dark, gold accent */}
      <section className="relative overflow-hidden bg-ink px-6 pb-16 pt-32 text-paper md:px-16 md:pt-48 md:pb-24">
        <div className="mx-auto max-w-[1600px]">
          <nav className="mb-12 text-[11px] uppercase tracking-[0.2em] text-paper/40" aria-label="Breadcrumb">
            <span>Showroom</span>
            <span className="mx-3 text-paper/20">/</span>
            <span className="text-paper">{category.name}</span>
          </nav>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-8">
              <p
                className="mb-6 text-[11px] font-bold uppercase tracking-[0.4em]"
                style={{ color: "#e8b04b" }}
              >
                Kolekcja
              </p>
              <h1 className="text-[clamp(2.5rem,7vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.03em]">
                {category.name}
              </h1>
            </div>
            <div className="md:col-span-4 md:pt-6">
              <p className="text-sm leading-relaxed text-paper/60">
                {category.description}
              </p>
              <p
                className="mt-6 text-[11px] uppercase tracking-[0.2em]"
                style={{ color: "#e8b04b" }}
              >
                {products.length}{" "}
                {products.length === 1 ? "produkt" : "produkty"} · Make-to-Order
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Produkty — dark, duże karty z gold hover */}
      <section className="bg-ink px-6 py-16 text-paper md:px-16 md:py-24">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid grid-cols-1 gap-x-8 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, i) => (
              <FadeIn key={product.sku} delay={i * 0.1}>
                <div className={i % 3 === 1 ? "lg:mt-24" : ""}>
                  <V3ProductCard product={product} />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — gold accent */}
      <section className="bg-charcoal px-6 py-24 text-paper md:px-16 md:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[clamp(1.5rem,4vw,3rem)] font-light leading-[1.2] tracking-[-0.01em]">
            Nie znalazłeś idealnego?
            <br />
            <span className="font-extrabold" style={{ color: "#e8b04b" }}>
              Każdy mebel szyty na zamówienie.
            </span>
          </p>
        </div>
      </section>
    </>
  );
}

function V3ProductCard({ product }: { product: Product }) {
  const firstVariant = product.variants[0];

  return (
    <article className="group flex flex-col">
      <Link
        href={`/v3/produkt/${product.sku}`}
        className="group relative block aspect-[4/5] w-full overflow-hidden bg-charcoal"
      >
        <Image
          src={firstVariant.media.hero_staging}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
        {product.badge && (
          <span
            className="absolute left-4 top-4 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-ink"
            style={{ background: "#e8b04b" }}
          >
            {product.badge}
          </span>
        )}
        <div className="absolute bottom-4 left-4 flex gap-1.5">
          {product.variants.slice(0, 5).map((v) => (
            <span
              key={v.sku}
              className="h-4 w-4 border border-paper/60"
              style={{ backgroundColor: v.swatch_color }}
              aria-hidden
            />
          ))}
        </div>
      </Link>

      <div className="mt-6 flex flex-col gap-2">
        <p
          className="text-[10px] font-bold uppercase tracking-[0.3em]"
          style={{ color: "#e8b04b" }}
        >
          {product.collection}
        </p>
        <Link
          href={`/v3/produkt/${product.sku}`}
          className="text-[clamp(1.125rem,2vw,1.5rem)] font-extrabold leading-[1.1] tracking-[-0.01em] text-paper transition-colors hover:text-paper/80"
        >
          {product.name}
        </Link>
        <div className="mt-2 flex items-baseline justify-between">
          <span className="text-base font-bold tabular-nums text-paper">
            {product.base_price.toLocaleString("pl-PL")} zł
          </span>
          {product.rating && (
            <span className="text-[10px] text-paper/40">
              {product.rating} ★
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
