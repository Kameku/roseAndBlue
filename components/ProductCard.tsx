import Image from "next/image";
import Link from "next/link";
import { categoryInfo, type Product } from "@/lib/catalog";
import { waProduct } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";
import { HeartButton } from "./Wishlist";

type Props = {
  product: Product;
  /** Copia de relleno del carrusel: oculta para lectores de pantalla y teclado. */
  clone?: boolean;
  imageSizes?: string;
  imageHeight?: string;
  style?: React.CSSProperties;
  className?: string;
};

export default function ProductCard({
  product: p,
  clone = false,
  imageSizes = "(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 300px",
  imageHeight = "h-[380px] md:h-[360px]",
  style,
  className = "",
}: Props) {
  const tab = clone ? -1 : undefined;
  return (
    <article
      aria-hidden={clone || undefined}
      style={style}
      className={`group rounded-[20px] bg-white p-2.5 shadow-[0_2px_10px_rgba(0,0,0,0.05)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_18px_36px_rgba(46,110,142,0.2)] ${className}`}
    >
      <div className={`relative overflow-hidden rounded-[14px] bg-studio ${imageHeight}`}>
        <Link href={`/producto/${p.slug}`} tabIndex={tab} className="absolute inset-0" aria-label={`Ver ${p.name}`}>
          <Image src={p.image} alt={clone ? "" : p.alt} fill sizes={imageSizes} className="object-cover object-top transition-transform duration-500 group-hover:scale-105" />
        </Link>

        {p.badge && <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-text">{p.badge}</span>}

        <HeartButton slug={p.slug} name={p.name} tabIndex={tab} className="absolute right-3 top-3" />

        <a
          href={waProduct(p.name, { slug: p.slug })}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={tab}
          aria-label={`Pedir ${p.name} por WhatsApp`}
          className="group/wa absolute bottom-3 right-3 flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-white shadow-[0_8px_20px_rgba(0,0,0,0.18)] transition-all duration-300 ease-out group-hover:w-[calc(100%-1.5rem)] group-hover:bg-[#25D366] focus-visible:w-[calc(100%-1.5rem)] focus-visible:bg-[#25D366] focus-visible:outline-none"
        >
          <WhatsAppIcon className="h-7 w-7 shrink-0 text-[#25D366] transition-colors duration-300 group-hover:text-white group-focus-visible/wa:text-white" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-[15px] font-extrabold text-[#062E16] opacity-0 transition-all duration-300 group-hover:ml-2 group-hover:max-w-[220px] group-hover:opacity-100 group-focus-visible/wa:ml-2 group-focus-visible/wa:max-w-[220px] group-focus-visible/wa:opacity-100">
            Pedir por WhatsApp
          </span>
        </a>
      </div>

      <div className="px-1.5 pb-1.5 pt-3">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{categoryInfo[p.category].name}</p>
        <Link href={`/producto/${p.slug}`} tabIndex={tab} className="mt-0.5 block text-base font-bold text-ink hover:text-blue">
          {p.name}
        </Link>
      </div>
    </article>
  );
}
