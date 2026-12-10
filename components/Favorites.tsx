"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { featured as products } from "@/lib/catalog";
import Link from "next/link";
import ProductCard from "./ProductCard";

const GAP = 18; // px entre tarjetas
const DURATION = 550; // ms de cada desplazamiento
const AUTOPLAY = 3500; // ms entre movimientos automáticos

export default function Favorites() {
  const n = products.length;
  // Tres copias seguidas: el usuario siempre ve la del medio y nunca llega a un borde.
  const loop = [...products, ...products, ...products];

  const viewRef = useRef<HTMLDivElement>(null);
  const [cardW, setCardW] = useState(0);
  const [pos, setPos] = useState(n);
  const [animate, setAnimate] = useState(false);
  const [paused, setPaused] = useState(false);
  const posRef = useRef(n);
  const busy = useRef(false);
  const touchX = useRef<number | null>(null);

  posRef.current = pos;

  // Ancho de cada tarjeta según el espacio: 4 en escritorio, 2 en tableta, 1 en celular.
  useEffect(() => {
    const el = viewRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      const perView = w >= 1000 ? 4 : w >= 600 ? 2 : 1;
      setCardW((w - GAP * (perView - 1)) / perView);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Activa la animación solo después de medir, para que no haya salto al cargar.
  useEffect(() => {
    if (!cardW || animate) return;
    const id = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(id);
  }, [cardW, animate]);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (busy.current || !cardW) return;
      busy.current = true;
      setAnimate(true);
      setPos((p) => p + dir);
      // Al terminar, si salió de la copia del medio, vuelve a ella sin animación (no se nota).
      window.setTimeout(() => {
        const p = posRef.current;
        if (p >= 2 * n || p < n) {
          setAnimate(false);
          setPos(p >= 2 * n ? p - n : p + n);
        }
        busy.current = false;
      }, DURATION + 30);
    },
    [cardW, n]
  );

  // Movimiento automático (se pausa con el mouse encima o con el foco del teclado).
  useEffect(() => {
    if (paused || !cardW) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => go(1), AUTOPLAY);
    return () => window.clearInterval(t);
  }, [paused, cardW, go]);

  const offset = cardW ? -pos * (cardW + GAP) : 0;

  return (
    <section id="destacados" className="scroll-mt-6 pt-24" aria-roledescription="carrusel" aria-label="Favoritos de la temporada">
      <div className="px-6 text-center">
        <h2 className="font-display text-[30px] font-extrabold uppercase tracking-[-0.01em] text-[#2B3340] md:text-[44px]">
          Favoritos de la temporada
        </h2>
        <p className="mt-2.5 text-muted">Denim, cuadros y color block: lo que se está llevando, en tallas para ellos.</p>
      </div>

      <div
        className="mx-auto mt-6 flex max-w-[1280px] items-center gap-2 px-3 md:gap-3 md:px-6"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        <button
          type="button"
          aria-label="Ver la anterior"
          onClick={() => go(-1)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-lg text-ink shadow-[0_2px_10px_rgba(0,0,0,0.1)] transition hover:bg-ink hover:text-white"
        >
          ←
        </button>

        <div
          ref={viewRef}
          className="flex-1 overflow-hidden py-6"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div
            className="flex"
            style={{
              gap: GAP,
              transform: `translate3d(${offset}px,0,0)`,
              transition: animate ? `transform ${DURATION}ms cubic-bezier(.22,.61,.36,1)` : "none",
            }}
          >
            {loop.map((p, i) => (
              <ProductCard
                key={`${p.slug}-${i}`}
                product={p}
                clone={i < n || i >= 2 * n}
                className="shrink-0"
                style={{ width: cardW || "calc(25% - 13.5px)" }}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          aria-label="Ver la siguiente"
          onClick={() => go(1)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-lg text-ink shadow-[0_2px_10px_rgba(0,0,0,0.1)] transition hover:bg-ink hover:text-white"
        >
          →
        </button>
      </div>

      <div className="mt-2 text-center">
        <Link href="/catalogo" className="inline-flex h-12 items-center rounded-full border-[1.5px] border-ink px-6 text-sm font-bold tracking-[0.06em] text-ink transition hover:bg-ink hover:text-white">
          VER TODO EL CATÁLOGO →
        </Link>
      </div>
    </section>
  );
}
