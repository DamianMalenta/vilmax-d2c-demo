import { Header } from "@/components/server/Header";
import { TrustBadges } from "@/components/server/TrustBadges";
import { ProductCard } from "@/components/server/ProductCard";
import { FadeIn } from "@/components/client/FadeIn";
import { fetchProductsByCategory, fetchCategory } from "@/lib/api";

export async function generateStaticParams() {
  return [{ slug: "narozniki" }, { slug: "sofy" }, { slug: "lozka" }];
}

export default async function V1CategoryPage({
  params,
}: PageProps<"/v1/kategoria/[slug]">) {
  const { slug } = await params;
  const [category, products] = await Promise.all([
    fetchCategory(slug),
    fetchProductsByCategory(slug),
  ]);

  if (!category) {
    return (
      <>
        <Header variant="light" version="v1" />
        <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 pt-20">
          <p className="text-sm text-ash">Kategoria nie znaleziona</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Header variant="light" version="v1" />

      <section className="border-b border-line bg-offwhite px-6 pb-10 pt-32 md:px-12 md:pt-40">
        <div className="mx-auto max-w-[1600px]">
          <nav className="mb-4 text-[11px] text-ash" aria-label="Breadcrumb">
            <span>Strona główna</span>
            <span className="mx-2">/</span>
            <span className="text-graphite">{category.name}</span>
          </nav>
          <h1 className="text-4xl font-extrabold tracking-tight text-ink md:text-5xl lg:text-6xl">
            {category.name}
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-graphite">
            {category.description}
          </p>
          <p className="mt-4 text-xs text-ash">
            {products.length} {products.length === 1 ? "produkt" : "produkty"}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1600px] px-6 py-12 md:px-12">
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <FadeIn key={product.sku} delay={i * 0.08}>
              <ProductCard product={product} version="v1" />
            </FadeIn>
          ))}
        </div>
      </section>

      <TrustBadges variant="light" />
    </>
  );
}
