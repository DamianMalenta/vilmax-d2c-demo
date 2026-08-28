import { Header } from "@/components/server/Header";
import { ProductCard } from "@/components/server/ProductCard";
import { FadeIn } from "@/components/client/FadeIn";
import { fetchProductsByCategory, fetchCategory } from "@/lib/api";

export async function generateStaticParams() {
  return [{ slug: "narozniki" }, { slug: "sofy" }, { slug: "lozka" }];
}

export default async function V2CategoryPage({
  params,
}: PageProps<"/v2/kategoria/[slug]">) {
  const { slug } = await params;
  const [category, products] = await Promise.all([
    fetchCategory(slug),
    fetchProductsByCategory(slug),
  ]);

  if (!category) {
    return (
      <>
        <Header variant="light" version="v2" />
        <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 pt-20">
          <p className="text-sm text-ash">Kategoria nie znaleziona</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Header variant="light" version="v2" />

      <section className="border-b border-line bg-paper px-6 pb-16 pt-32 md:px-16 md:pt-48 md:pb-24">
        <div className="mx-auto max-w-[1600px]">
          <nav className="mb-12 text-[11px] uppercase tracking-[0.2em] text-ash" aria-label="Breadcrumb">
            <span>Strona główna</span>
            <span className="mx-3 text-line">/</span>
            <span className="text-ink">{category.name}</span>
          </nav>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-8">
              <h1 className="text-[clamp(2.5rem,7vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.03em] text-ink">
                {category.name}
              </h1>
            </div>
            <div className="md:col-span-4 md:pt-6">
              <p className="text-sm leading-relaxed text-graphite">{category.description}</p>
              <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-ash">
                {products.length} {products.length === 1 ? "produkt" : "produkty"} · Make-to-Order
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 py-16 md:px-16 md:py-24">
        <div className="grid grid-cols-1 gap-x-8 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <FadeIn key={product.sku} delay={i * 0.1}>
              <div className={i % 3 === 1 ? "lg:mt-24" : ""}>
                <ProductCard product={product} version="v2" />
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-offwhite px-6 py-24 md:px-16 md:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[clamp(1.5rem,4vw,3rem)] font-light leading-[1.2] tracking-[-0.01em] text-ink">
            Nie znalazłeś idealnego?
            <br />
            <span className="font-extrabold">Każdy mebel szyty na zamówienie.</span>
          </p>
          <p className="mt-6 text-sm text-graphite">
            Wybierz tkaninę, kolor i konfigurację. Produkcja rozpoczyna się
            po złożeniu zamówienia.
          </p>
        </div>
      </section>
    </>
  );
}
