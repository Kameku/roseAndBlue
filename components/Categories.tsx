import Image from "next/image";
import Link from "next/link";
import { categoryInfo, categoryOrder, products } from "@/lib/catalog";

export default function Categories() {
  return (
    <section id="categorias" className="mx-auto mt-24 max-w-[1280px] scroll-mt-6 px-6">
      <h2 className="mb-8 text-center font-display text-[30px] font-extrabold uppercase text-[#2B3340] md:text-[44px]">Encuentra su estilo</h2>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <Link href="/catalogo" className="col-span-2 flex min-h-[220px] flex-col justify-between rounded-3xl bg-blue p-6 text-white transition hover:bg-blue-dark lg:col-span-1 lg:min-h-[300px]">
          <p className="font-display text-[44px] font-extrabold">{products.length}+</p>
          <p className="text-[13px] font-bold tracking-[0.1em]">PRENDAS CON ESTILO EN EL CATÁLOGO</p>
          <span className="font-bold">Ver todo →</span>
        </Link>
        {categoryOrder.map((key) => {
          const c = categoryInfo[key];
          return (
            <Link
              key={key}
              href={`/catalogo/${key}`}
              className={`group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-3xl p-3.5 text-[#2B3340] lg:min-h-[300px] ${c.bg}`}
            >
              <Image src={c.image} alt="" fill sizes="(max-width: 1024px) 50vw, 250px" className="object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-105" />
              <span className="relative flex justify-between gap-2 rounded-full bg-white px-4 py-2.5 font-bold">
                {c.name} <span aria-hidden="true">→</span>
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
