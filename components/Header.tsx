"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { waLink } from "@/lib/site";
import { usePathname } from "next/navigation";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "./Icons";
import { useWishlist } from "./Wishlist";

const links = [
  { href: "/catalogo", label: "Catálogo" },
  { href: "/catalogo/ninas", label: "Niñas" },
  { href: "/catalogo/ninos", label: "Niños" },
  { href: "/catalogo/bebes", label: "Bebés" },
  { href: "/catalogo/accesorios", label: "Accesorios" },
  { href: "/#pedir", label: "Cómo pedir" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { slugs, ready } = useWishlist();
  const count = ready ? slugs.length : 0;
  const active = (href: string) => href !== "/#pedir" && (pathname === href || (href !== "/catalogo" && pathname.startsWith(href)));

  return (
    <header className="relative z-30 mx-auto flex max-w-[1344px] items-center justify-between gap-6 px-6 py-3.5">
      <Link href="/" aria-label="Rose and Blue Kids, inicio" className="shrink-0">
        <Image src="/img/logo-rose-and-blue.png" alt="Rose and Blue Kids" width={440} height={239} priority className="h-[52px] w-auto md:h-[60px]" />
      </Link>

      <div className="flex items-center gap-3 lg:gap-6">
        <nav aria-label="Catálogo" className="hidden items-center gap-7 font-display text-sm font-semibold lg:flex">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              aria-current={active(l.href) ? "page" : undefined}
              className={`transition-colors hover:text-blue ${active(l.href) ? "text-blue underline decoration-2 underline-offset-8" : "text-ink"}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/lista-de-deseos"
          aria-label={`Lista de deseos${count ? `, ${count} ${count === 1 ? "prenda" : "prendas"}` : ""}`}
          className="relative flex h-11 w-11 items-center justify-center rounded-full text-ink transition hover:bg-rose-soft"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.4 4.5 6.9 4.5c2 0 3.4 1.1 5.1 3 1.7-1.9 3.1-3 5.1-3 3.5 0 5.5 3.5 4.2 6.8-1.8 4.6-9.3 9.2-9.3 9.2z" />
          </svg>
          {count > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E0457B] px-1 text-[11px] font-bold text-white">{count}</span>
          )}
        </Link>

        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center gap-2.5 rounded-lg bg-pastel px-4 font-display text-[15px] font-extrabold text-ink shadow-[0_6px_18px_rgba(232,150,182,0.35)] transition-transform hover:-translate-y-0.5 md:h-[52px] md:px-6"
        >
          <WhatsAppIcon />
          <span className="hidden xl:inline">Escríbenos por WhatsApp</span>
          <span className="hidden sm:inline xl:hidden">WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="flex h-11 w-11 items-center justify-center rounded-lg text-ink lg:hidden"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {open && (
        <nav
          id="menu-movil"
          aria-label="Catálogo"
          className="absolute inset-x-4 top-full rounded-2xl border border-line bg-white p-2 font-display text-base font-semibold shadow-xl lg:hidden"
        >
          {links.map((l) => (
            <Link key={l.label} href={l.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-ink hover:bg-rose-soft">
              {l.label}
            </Link>
          ))}
          <Link href="/lista-de-deseos" onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-ink hover:bg-rose-soft">
            Lista de deseos{count ? ` (${count})` : ""}
          </Link>
        </nav>
      )}
    </header>
  );
}
