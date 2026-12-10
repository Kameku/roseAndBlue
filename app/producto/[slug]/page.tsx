import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductActions from "@/components/ProductActions";
import ProductCard from "@/components/ProductCard";
import { TruckIcon } from "@/components/Icons";
import { byCategory, categoryInfo, getProduct, products } from "@/lib/catalog";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.description,
    openGraph: { title: `${p.name} · Rose and Blue Kids`, description: p.description, images: [{ url: p.image }] },
  };
}

export default async function ProductoPage({ params }: Props) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const cat = categoryInfo[p.category];
  const related = [...byCategory(p.category), ...products].filter((x, i, a) => x.slug !== p.slug && a.findIndex((y) => y.slug === x.slug) === i).slice(0, 4);

  return (
    <main className="mx-auto max-w-[1280px] px-6 pb-4 pt-10">
      <nav aria-label="Ruta" className="text-sm text-muted">
        <Link href="/" className="hover:text-blue">Inicio</Link>
        <span className="mx-2">/</span>
        <Link href="/catalogo" className="hover:text-blue">Catálogo</Link>
        <span className="mx-2">/</span>
        <Link href={`/catalogo/${p.category}`} className="hover:text-blue">{cat.name}</Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{p.name}</span>
      </nav>

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-studio">
          <Image src={p.image} alt={p.alt} fill priority sizes="(max-width: 1024px) 100vw, 620px" className="object-cover object-top" />
          {p.badge && <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-text">{p.badge}</span>}
        </div>

        <div className="lg:pt-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A8436F]">{cat.name}</p>
          <h1 className="mt-3 font-display text-[36px] font-extrabold leading-[1.05] tracking-[-0.01em] text-ink md:text-[48px]">{p.name}</h1>
          <p className="mt-5 max-w-[520px] text-lg leading-relaxed text-text">{p.description}</p>

          <ProductActions product={p} />

          <ul className="mt-8 space-y-3 border-t border-line pt-6 text-sm text-text">
            <li className="flex items-center gap-3">
              <TruckIcon className="h-6 w-6 shrink-0 text-blue" />
              Entregas en toda Colombia. Envío gratis en Navidad (aplican condiciones).
            </li>
            <li className="flex items-center gap-3">
              <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-soft text-xs font-bold text-rose-dark">?</span>
              Te confirmamos disponibilidad, precio y envío por WhatsApp antes de pagar.
            </li>
          </ul>
        </div>
      </div>

      <section className="mt-20" aria-label="También te puede gustar">
        <h2 className="font-display text-[28px] font-extrabold uppercase text-[#2B3340] md:text-[36px]">También te puede gustar</h2>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((r) => (
            <ProductCard key={r.slug} product={r} imageHeight="h-[380px] sm:h-[320px]" />
          ))}
        </div>
      </section>
    </main>
  );
}
