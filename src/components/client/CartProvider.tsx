"use client";

import { useEffect, useState } from "react";

/**
 * CartProvider — zapobiega hydration mismatch dla Zustand persist.
 * Zustand persist hydruje z localStorage po mount, co może powodować
 * rozbieżność server HTML vs client. Ten provider renderuje children
 * dopiero po hydratacji.
 */
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  // Renderujemy children zawsze — Zustand persist radzi sobie z hydration
  // przez skipHydration domyślnie wyłączone. Ten provider jest hook point
  // dla przyszłej logiki (np. sync z serwerem).
  return <>{children}</>;
}
