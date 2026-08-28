import Link from "next/link";
import { CartButton } from "@/components/client/CartButton";
import { categories } from "@/lib/master-json";
import { SHOP_ENABLED } from "@/lib/shop-config";

/**
 * Header — przezroczysty nagłówek (Glassmorphism) na hero,
 * na podstronach: glass-light (jaśniejsze tło).
 * `version` prop determines link prefix (/v1, /v2, /v3).
 */
export function Header({
  variant = "glass",
  version = "v2",
}: {
  variant?: "glass" | "light";
  version?: string;
}) {
  const glassClass = variant === "glass" ? "glass" : "glass-light";
  const linkColor = variant === "glass" ? "text-paper/80 hover:text-paper" : "text-graphite hover:text-ink";
  const logoColor = variant === "glass" ? "text-paper" : "text-ink";

  return (
    <header className={`fixed top-0 left-0 right-0 z-30 ${glassClass}`}>
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-16">
        <Link
          href={`/${version}`}
          className={`text-[clamp(1.125rem,2vw,1.5rem)] font-extrabold tracking-[0.25em] ${logoColor}`}
          aria-label="Vilmax — strona główna"
        >
          VILMAX
        </Link>

        <nav className="hidden items-center gap-12 md:flex">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/${version}/kategoria/${cat.slug}`}
              className={`text-[11px] font-medium uppercase tracking-[0.25em] transition-colors ${linkColor}`}
            >
              {cat.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          {SHOP_ENABLED && <CartButton />}
        </div>
      </div>
    </header>
  );
}
