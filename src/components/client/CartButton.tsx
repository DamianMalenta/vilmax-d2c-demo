"use client";

import { useCartStore } from "@/store/cartStore";

export function CartButton() {
  const { totalCount, toggle } = useCartStore();
  const count = totalCount();

  return (
    <button
      onClick={toggle}
      className="relative flex items-center gap-2 text-paper transition-opacity hover:opacity-80"
      aria-label={`Koszyk — ${count} produktów`}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        className="text-paper"
      >
        <path
          d="M4 6h15l-1.5 9h-12L4 6zM4 6L3 2H1M7 20a1 1 0 100-2 1 1 0 000 2zM16 20a1 1 0 100-2 1 1 0 000 2z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {count > 0 && (
        <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center bg-paper px-1 text-[10px] font-bold tabular-nums text-ink">
          {count}
        </span>
      )}
    </button>
  );
}
