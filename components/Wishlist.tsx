"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const KEY = "rb-lista-deseos";

type Ctx = {
  slugs: string[];
  ready: boolean;
  has: (slug: string) => boolean;
  toggle: (slug: string) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const WishlistContext = createContext<Ctx | null>(null);

function read(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [slugs, setSlugs] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSlugs(read());
    setReady(true);
    // Mantiene la lista igual si la página está abierta en varias pestañas.
    const onStorage = (e: StorageEvent) => e.key === KEY && setSlugs(read());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const save = useCallback((next: string[]) => {
    setSlugs(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* navegador sin almacenamiento: la lista vive solo en esta visita */
    }
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      slugs,
      ready,
      has: (s) => slugs.includes(s),
      toggle: (s) => save(slugs.includes(s) ? slugs.filter((x) => x !== s) : [...slugs, s]),
      remove: (s) => save(slugs.filter((x) => x !== s)),
      clear: () => save([]),
    }),
    [slugs, ready, save]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist debe usarse dentro de WishlistProvider");
  return ctx;
}

/** Botón de corazón para guardar una prenda en la lista de deseos. */
export function HeartButton({ slug, name, className = "", tabIndex }: { slug: string; name: string; className?: string; tabIndex?: number }) {
  const { has, toggle } = useWishlist();
  const on = has(slug);
  return (
    <button
      type="button"
      tabIndex={tabIndex}
      onClick={() => toggle(slug)}
      aria-pressed={on}
      aria-label={on ? `Quitar ${name} de la lista de deseos` : `Guardar ${name} en la lista de deseos`}
      className={`flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition hover:scale-110 ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.4 4.5 6.9 4.5c2 0 3.4 1.1 5.1 3 1.7-1.9 3.1-3 5.1-3 3.5 0 5.5 3.5 4.2 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"
          className={on ? "fill-[#E0457B] stroke-[#E0457B]" : "fill-none stroke-ink"}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
