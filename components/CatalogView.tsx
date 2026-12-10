import Link from "next/link";
import { byCategory, categoryInfo, categoryOrder, products, type Category } from "@/lib/catalog";
import { waLink } from "@/lib/site";
import ProductCard from "./ProductCard";
import { WhatsAppIcon } from "./Icons";

export default function CatalogView({ category }: { category?: Category }) {
  const list = category ? byCategory(category) : products;
  const info = category ? categoryInfo[category] : null;

  const chips: { href: string; label: string; on: boolean }[] = [
    { href: "/catalogo", label: "Todo", on: !category },
    ...categoryOrder.map((c) => ({ href: `/catalogo/${c}`, label: categoryInfo[c].name, on: c === category })),
  ];

  return (
    <main className="mx-auto max-w-[1280px] px-6 pb-4 pt-10 md:pt-14">
      <nav aria-label="Ruta" className="text-sm text-muted">
        <Link href="/" className="hover:text-blue">Inicio</Link>
        <span className="mx-2">/</span>
        {info ? (
          <>
            <Link href="/catalogo" className="hover:text-blue">Catálogo</Link>
            <span className="mx-2">/</span>
            <span className="text-ink">{info.name}</span>
          </>
        ) : (
          <span className="text-ink">Catálogo</span>
        )}
      </nav>

      <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="font-display text-[38px] font-extrabold uppercase leading-none tracking-[-0.01em] text-[#2B3340] md:text-[56px]">
            {info ? info.title : "Catálogo"}
          </h1>
          <p className="mt-4 max-w-[560px] leading-relaxed text-muted">
            {info ? info.intro : "Todas nuestras prendas para niñas, niños y bebés. Guarda tus favoritas con el corazón y pídelas por WhatsApp."}
          </p>
        </div>
        <p className="text-sm font-semibold text-muted">
          {list.length} {list.length === 1 ? "prenda" : "prendas"}
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2" role="list" aria-label="Filtrar por categoría">
        {chips.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            role="listitem"
            aria-current={c.on ? "page" : undefined}
            className={`inline-flex h-11 items-center rounded-full border-[1.5px] px-5 text-sm font-bold transition ${
              c.on ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"
            }`}
          >
            {c.label}
          </Link>
        ))}
      </div>

      {list.length ? (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.slug} product={p} imageHeight="h-[400px] sm:h-[340px]" />
          ))}
        </div>
      ) : (
        <p className="mt-12 rounded-3xl bg-white p-10 text-center text-muted">Pronto tendremos prendas en esta categoría.</p>
      )}

      <div className="mt-16 flex flex-col items-center justify-between gap-5 rounded-[28px] bg-blue-soft px-8 py-8 text-center md:flex-row md:text-left">
        <div>
          <p className="font-display text-2xl font-extrabold text-ink">¿Buscas una talla o un color?</p>
          <p className="mt-1 text-text">Escríbenos y te contamos qué hay disponible. También tenemos prendas que aún no están en la web.</p>
        </div>
        <a
          href={waLink(`Hola, estoy viendo el catálogo${info ? ` de ${info.name.toLowerCase()}` : ""} de Rose and Blue Kids y quiero preguntar por tallas y colores.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-[52px] shrink-0 items-center gap-2.5 rounded-lg bg-[#25D366] px-6 font-extrabold text-[#062E16] transition hover:bg-[#1FBE5C]"
        >
          <WhatsAppIcon /> Escríbenos
        </a>
      </div>
    </main>
  );
}
