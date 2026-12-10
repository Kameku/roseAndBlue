import Image from "next/image";
import Link from "next/link";
import { site, waLink } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-white">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-6 px-6 py-10 text-sm md:grid-cols-3">
        <Image src="/img/logo-rose-and-blue.png" alt="Rose and Blue Kids" width={440} height={239} className="h-16 w-auto" />
        <div className="leading-[1.8]">
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="hover:text-blue">
            WhatsApp{site.whatsapp ? `: +${site.whatsapp}` : ""}
          </a>
          <br />
          {site.instagram ? (
            <a href={`https://instagram.com/${site.instagram.replace("@", "")}`} target="_blank" rel="noopener noreferrer" className="hover:text-blue">
              Instagram: @{site.instagram.replace("@", "")}
            </a>
          ) : (
            <span>Instagram</span>
          )}
          <br />
          {site.city ? `${site.city}, Colombia` : "Envíos a toda Colombia"}
        </div>
        <div className="leading-[1.8] text-muted">
          <nav aria-label="Pie de página" className="mb-2 flex flex-wrap gap-x-4 font-semibold text-ink">
            <Link href="/catalogo" className="hover:text-blue">Catálogo</Link>
            <Link href="/lista-de-deseos" className="hover:text-blue">Lista de deseos</Link>
            <Link href="/#pedir" className="hover:text-blue">Cómo pedir</Link>
          </nav>
          Moda infantil · Niñas, niños y bebés
          <br />© {new Date().getFullYear()} Rose and Blue Kids
        </div>
      </div>
    </footer>
  );
}
