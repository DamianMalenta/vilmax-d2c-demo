/**
 * TrustBadges — pasek trust.
 * Styl: ciemny pasek #1A1A1A z białym tekstem (per zwiad wizualny §2).
 *
 * Gdy SHOP_ENABLED=false: badge wizerunkowe (Make-to-Order, Trzcianka, od 2015, 10 500m²).
 * Gdy SHOP_ENABLED=true:  badge sprzedażowe (Darmowa dostawa, Raty 3x0%, 30 dni, Gwarancja).
 */
import { SHOP_ENABLED } from "@/lib/shop-config";

export function TrustBadges({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const bgClass = variant === "dark" ? "bg-charcoal text-paper" : "bg-paper text-ink border-y border-line";

  const badges = SHOP_ENABLED
    ? [
        {
          icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M3 7h11v8H3V7zM14 10h4l3 3v2h-7v-5z" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="7" cy="17" r="2" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="17" cy="17" r="2" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          ),
          title: "Darmowa dostawa",
          subtitle: "Na parter, z umówionym terminem",
        },
        {
          icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M3 6h18v12H3V6zM3 10h18" stroke="currentColor" strokeWidth="1.5" />
              <path d="M7 14h4" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          ),
          title: "Raty 3x0%",
          subtitle: "Bez odsetek, bez ukrytych kosztów",
        },
        {
          icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7l3-7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          ),
          title: "30 dni na próbę",
          subtitle: "Sprawdź w swoim salonie",
        },
        {
          icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 22s8-4 8-12V5l-8-3-8 3v5c0 8 8 12 8 12z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ),
          title: "2 lata gwarancji",
          subtitle: "Produkcja Europa",
        },
      ]
    : [
        {
          icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 22s8-4 8-12V5l-8-3-8 3v5c0 8 8 12 8 12z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ),
          title: "Make-to-Order",
          subtitle: "Każdy mebel szyty na zamówienie",
        },
        {
          icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          ),
          title: "Trzcianka, Wielkopolska",
          subtitle: "Trzy fabryki od 2015",
        },
        {
          icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M3 3h18v18H3zM3 9h18M9 21V9" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          ),
          title: "10 500 m²",
          subtitle: "Automatyczna krojownia, dział technologiczny",
        },
        {
          icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7l3-7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          ),
          title: "Rzemiosło",
          subtitle: "Sprężyny faliste, pianki HR, bouclé",
        },
      ];

  return (
    <div className={`${bgClass} w-full`}>
      <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-4 px-6 py-5 md:grid-cols-4 md:px-12">
        {badges.map((badge) => (
          <div key={badge.title} className="flex items-center gap-3">
            <div className="flex-shrink-0 opacity-80">{badge.icon}</div>
            <div>
              <p className="text-xs font-semibold">{badge.title}</p>
              <p className="text-[10px] opacity-70">{badge.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
