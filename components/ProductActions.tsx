"use client";

import { useState } from "react";
import type { Product } from "@/lib/catalog";
import { waProduct } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";
import { useWishlist } from "./Wishlist";

export default function ProductActions({ product }: { product: Product }) {
  const [size, setSize] = useState<string>();
  const { has, toggle } = useWishlist();
  const saved = has(product.slug);
  const sizes = product.sizes ?? [];

  return (
    <div className="mt-8">
      {sizes.length > 0 ? (
        <fieldset>
          <legend className="text-sm font-bold text-ink">Elige la talla</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                aria-pressed={size === s}
                className={`h-11 min-w-12 rounded-lg border-[1.5px] px-3 text-sm font-bold transition ${
                  size === s ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </fieldset>
      ) : (
        <p className="rounded-2xl bg-blue-soft px-4 py-3 text-sm text-blue-dark">
          Pregúntanos por las tallas y colores disponibles: te respondemos por WhatsApp.
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href={waProduct(product.name, { size, slug: product.slug })}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-14 flex-1 items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-6 text-base font-extrabold text-[#062E16] shadow-[0_8px_20px_rgba(37,211,102,0.3)] transition hover:bg-[#1FBE5C]"
        >
          <WhatsAppIcon className="h-6 w-6" />
          {size ? `Pedir talla ${size} por WhatsApp` : "Pedir por WhatsApp"}
        </a>
        <button
          type="button"
          onClick={() => toggle(product.slug)}
          aria-pressed={saved}
          className={`inline-flex h-14 items-center justify-center gap-2 rounded-xl border-[1.5px] px-6 font-bold transition ${
            saved ? "border-[#E0457B] bg-[#FDECF2] text-[#B02A5B]" : "border-ink text-ink hover:bg-ink hover:text-white"
          }`}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path
              d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.4 4.5 6.9 4.5c2 0 3.4 1.1 5.1 3 1.7-1.9 3.1-3 5.1-3 3.5 0 5.5 3.5 4.2 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"
              fill={saved ? "#E0457B" : "none"}
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
          {saved ? "Guardada en tu lista" : "Guardar en mi lista"}
        </button>
      </div>
    </div>
  );
}
