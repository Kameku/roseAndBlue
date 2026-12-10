import Image from "next/image";
import { waLink, waProduct } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

export default function NewArrivals() {
  return (
    <section className="mx-auto max-w-[1280px] px-6 pt-20">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end md:gap-8">
        <h2 className="font-display text-[34px] font-extrabold uppercase leading-none tracking-[-0.01em] text-[#2B3340] md:text-[52px]">
          Recién llegados
        </h2>
        <p className="max-w-[350px] text-[15px] leading-relaxed text-muted md:mb-2">
          Las prendas que acaban de llegar. Pregunta por tallas y disponibilidad por WhatsApp.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        <article className="relative flex min-h-[540px] flex-col justify-end overflow-hidden rounded-3xl bg-studio p-[18px]">
          <Image src="/img/buzo-crop-rosado.jpg" alt="Niña con buzo crop rosado y pantalón denim de bota ancha" fill sizes="(max-width: 768px) 100vw, 400px" className="object-cover object-[center_30%]" />
          <div className="relative flex items-center justify-between rounded-2xl bg-white/95 py-2 pl-4 pr-2">
            <span className="text-sm font-bold text-ink">Buzo crop rosado</span>
            <a
              href={waProduct("Buzo crop rosado")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 text-[13px] font-extrabold text-[#0B2E1A] transition hover:bg-[#1FBE5C]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Pedir
            </a>
          </div>
        </article>

        <div className="flex flex-col gap-3.5">
          <a href="#destacados" className="flex h-14 items-center justify-between rounded-full bg-pastel px-[26px] text-sm font-bold tracking-[0.08em] text-ink transition-transform hover:-translate-y-0.5">
            VER LO NUEVO <span aria-hidden="true">→</span>
          </a>
          <a href="/catalogo" className="flex h-14 items-center justify-center rounded-full border-[1.5px] border-text text-sm font-bold tracking-[0.08em] text-text transition-colors hover:bg-ink hover:text-white">
            VER TODO EL CATÁLOGO
          </a>
          <article className="relative flex min-h-[390px] flex-1 flex-col justify-between overflow-hidden rounded-3xl bg-studio p-[18px]">
            <Image src="/img/capa-escocesa.jpg" alt="Niña sentada con capa de cuadros rojo y negro y pantalón de moños" fill sizes="(max-width: 768px) 100vw, 400px" className="object-cover object-[center_35%]" />
            <span className="relative self-start rounded-full bg-white px-3 py-1 text-xs font-bold text-blue-dark">NUEVO</span>
            <div className="relative flex items-center justify-between rounded-2xl bg-white/95 px-4 py-3">
              <p className="font-display text-xl font-extrabold leading-tight text-blue-dark">Colección Cuadros &amp; Moños</p>
              <a href="#destacados" aria-label="Ver la colección" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2B3340] text-white">
                →
              </a>
            </div>
          </article>
        </div>

        <article className="relative flex min-h-[540px] flex-col justify-end gap-2.5 overflow-hidden rounded-3xl bg-studio p-[18px]">
          <Image src="/img/buzo-texturizado-jogger.jpg" alt="Niño con buzo gris de textura y jogger crema" fill sizes="(max-width: 768px) 100vw, 400px" className="object-cover object-top" />
          <p className="absolute right-[22px] top-[18px] -rotate-[8deg] text-right font-hand text-[30px] leading-none text-[#A8436F]">
            ¡Listos
            <br />
            para jugar!
          </p>
          <div className="relative flex gap-2">
            <span className="rounded-[14px] bg-blue px-3.5 py-3 text-sm font-bold text-white">2 prendas</span>
            <span className="flex-1 rounded-[14px] bg-white/95 px-3.5 py-3 font-semibold text-text">Buzo texturizado + jogger</span>
          </div>
          <a
            href={waLink('Hola, quiero el look completo "Buzo texturizado + jogger" de Rose and Blue Kids. ¿Qué tallas tienen?')}
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex justify-between rounded-[14px] bg-white/95 px-3.5 py-3 font-semibold text-text"
          >
            Pedir el look completo <span aria-hidden="true">→</span>
          </a>
        </article>
      </div>
    </section>
  );
}
