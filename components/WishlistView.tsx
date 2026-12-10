"use client";

import Image from "next/image";
import Link from "next/link";
import { categoryInfo, featured, products } from "@/lib/catalog";
import { waProduct, waWishlist } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";
import ProductCard from "./ProductCard";
import { useWishlist } from "./Wishlist";

export default function WishlistView() {
  const { slugs, ready, remove, clear } = useWishlist();
  const items = slugs.map((s) => products.find((p) => p.slug === s)).filter((p) => !!p);

  return (
    <main className="mx-auto max-w-[1100px] px-6 pb-4 pt-10 md:pt-14">
      <nav aria-label="Ruta" className="text-sm text-muted">
        <Link href="/" className="hover:text-blue">Inicio</Link>
        <span className="mx-2">/</span>
        <span className="text-ink">Lista de deseos</span>
      </nav>

      <h1 className="mt-4 font-display text-[38px] font-extrabold uppercase leading-none tracking-[-0.01em] text-[#2B3340] md:text-[56px]">Lista de deseos</h1>

      {!ready ? (
        <div className="mt-10 h-40 animate-pulse rounded-3xl bg-white" />
      ) : items.length === 0 ? (
        <>
          <div className="mt-8 rounded-[28px] bg-rose-soft px-8 py-12 text-center">
            <svg viewBox="0 0 24 24" className="mx-auto h-12 w-12" fill="none" stroke="#B02A5B" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.4 4.5 6.9 4.5c2 0 3.4 1.1 5.1 3 1.7-1.9 3.1-3 5.1-3 3.5 0 5.5 3.5 4.2 6.8-1.8 4.6-9.3 9.2-9.3 9.2z" />
            </svg>
            <p className="mt-4 font-display text-2xl font-extrabold text-ink">Tu lista está vacía</p>
            <p className="mx-auto mt-2 max-w-[420px] text-rose-text">
              Toca el corazón de cualquier prenda para guardarla aquí. Después nos escribes por WhatsApp con toda tu lista en un solo mensaje.
            </p>
            <Link href="/catalogo" className="mt-6 inline-flex h-[52px] items-center rounded-lg bg-ink px-6 font-bold text-white">
              Ver el catálogo →
            </Link>
          </div>

          <h2 className="mt-16 font-display text-[26px] font-extrabold uppercase text-[#2B3340]">Te pueden gustar</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.slug} product={p} imageHeight="h-[380px] sm:h-[300px]" />
            ))}
          </div>
        </>
      ) : (
        <>
          <p className="mt-4 text-muted">
            {items.length} {items.length === 1 ? "prenda guardada" : "prendas guardadas"} en este navegador.
          </p>

          <ul className="mt-8 divide-y divide-line overflow-hidden rounded-[28px] border border-line bg-white">
            {items.map((p) => (
              <li key={p.slug} className="flex items-center gap-4 p-4 md:gap-6 md:p-5">
                <Link href={`/producto/${p.slug}`} className="relative h-28 w-24 shrink-0 overflow-hidden rounded-2xl bg-studio md:h-32 md:w-28">
                  <Image src={p.image} alt={p.alt} fill sizes="120px" className="object-cover object-top" />
                </Link>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{categoryInfo[p.category].name}</p>
                  <Link href={`/producto/${p.slug}`} className="mt-0.5 block font-display text-lg font-extrabold text-ink hover:text-blue">
                    {p.name}
                  </Link>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={waProduct(p.name, { slug: p.slug })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-full bg-[#25D366] px-4 text-sm font-extrabold text-[#062E16] hover:bg-[#1FBE5C]"
                    >
                      <WhatsAppIcon className="h-4 w-4" /> Pedir esta
                    </a>
                    <button
                      type="button"
                      onClick={() => remove(p.slug)}
                      className="inline-flex h-10 items-center rounded-full border border-line px-4 text-sm font-semibold text-text hover:border-ink"
                    >
                      Quitar
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-[28px] bg-ink px-8 py-8 text-center text-white md:flex-row md:text-left">
            <div>
              <p className="font-display text-2xl font-extrabold">Pide toda tu lista en un mensaje</p>
              <p className="mt-1 text-white/80">Te confirmamos tallas, disponibilidad, precio y envío.</p>
            </div>
            <a
              href={waWishlist(items.map((p) => p.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 shrink-0 items-center gap-2.5 rounded-xl bg-[#25D366] px-6 text-base font-extrabold text-[#062E16] transition hover:bg-[#1FBE5C]"
            >
              <WhatsAppIcon className="h-6 w-6" /> Enviar mi lista por WhatsApp
            </a>
          </div>

          <button type="button" onClick={clear} className="mt-5 text-sm font-semibold text-muted underline-offset-4 hover:underline">
            Vaciar la lista
          </button>
        </>
      )}
    </main>
  );
}
