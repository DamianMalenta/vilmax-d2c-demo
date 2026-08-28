import { Header } from "@/components/server/Header";
import { TrustBadges } from "@/components/server/TrustBadges";
import { DimensionsTable } from "@/components/server/DimensionsTable";
import { CrossSell } from "@/components/server/CrossSell";
import { PdpGallery, PdpPanel } from "@/components/client/PdpInteractive";
import { fetchProduct, fetchAllProducts } from "@/lib/api";
import { products as allProductsMock } from "@/lib/master-json";
import { SHOP_ENABLED } from "@/lib/shop-config";

export async function generateStaticParams() {
  return allProductsMock.map((p) => ({ sku: p.sku }));
}

export default async function V1ProductPage({
  params,
}: PageProps<"/v1/produkt/[sku]">) {
  const { sku } = await params;
  const product = await fetchProduct(sku);

  if (!product) {
    return (
      <>
        <Header variant="light" version="v1" />
        <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 pt-20">
          <p className="text-sm text-ash">Produkt nie znaleziony</p>
        </div>
      </>
    );
  }

  const allProducts = await fetchAllProducts();

  return (
    <>
      <Header variant="light" version="v1" />

      <nav
        className="mx-auto max-w-[1600px] px-6 pt-24 md:px-12 md:pt-32"
        aria-label="Breadcrumb"
      >
        <p className="text-[11px] text-ash">
          <span>Strona główna</span>
          <span className="mx-2">/</span>
          <span>{product.category_name}</span>
          <span className="mx-2">/</span>
          <span className="text-graphite">{product.collection}</span>
        </p>
      </nav>

      <div className="mx-auto max-w-[1600px] px-6 py-8 md:px-12 md:py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          <div className="lg:order-1">
            <PdpGallery product={product} />
          </div>
          <div className="lg:order-2">
            <div className="lg:sticky lg:top-28">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ash">
                {product.collection}
              </p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
                {product.name}
              </h1>

              {SHOP_ENABLED && product.badge && (
                <span className="mt-3 inline-block bg-paper px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-ink border border-line">
                  {product.badge}
                </span>
              )}

              {SHOP_ENABLED && product.rating && product.reviews_count && (
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-xs text-ash">
                    {"★".repeat(Math.round(product.rating))}
                    {"☆".repeat(5 - Math.round(product.rating))}
                  </span>
                  <span className="text-xs text-ash">
                    {product.rating} ({product.reviews_count} opinii)
                  </span>
                </div>
              )}

              {SHOP_ENABLED && (
                <div className="mt-6 flex items-baseline gap-3">
                  <span className="text-3xl font-bold tabular-nums text-ink">
                    {product.base_price.toLocaleString("pl-PL")} zł
                  </span>
                  {product.compare_at_price && (
                    <span className="text-lg tabular-nums text-promo line-through">
                      {product.compare_at_price.toLocaleString("pl-PL")} zł
                    </span>
                  )}
                </div>
              )}
              {SHOP_ENABLED && (
                <p className="mt-1 text-[10px] text-ash">
                  Raty 3x0% ·{" "}
                  {(product.base_price / 3).toLocaleString("pl-PL", {
                    maximumFractionDigits: 0,
                  })}{" "}
                  zł x 3
                </p>
              )}

              <p className="mt-6 text-sm leading-relaxed text-graphite">
                {product.description}
              </p>

              <PdpPanel product={product} />

              <div className="mt-8 border border-line">
                <div className="border-b border-line bg-offwhite px-5 py-3">
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink">
                    Specyfikacja
                  </h3>
                </div>
                <ul className="px-5 py-4">
                  {product.tech_specs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-start gap-3 border-b border-line py-2 text-xs last:border-0"
                    >
                      <span className="text-ash">·</span>
                      <span className="text-graphite">{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <DimensionsTable product={product} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <TrustBadges variant="light" />
      <CrossSell currentProduct={product} allProducts={allProducts} version="v1" />
    </>
  );
}
