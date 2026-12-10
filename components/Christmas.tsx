import Image from "next/image";
import { waLink } from "@/lib/site";
import { TruckIcon } from "./Icons";

const tags = ["Capas escocesas", "Moños y volantes", "Looks de fiesta"];

export default function Christmas() {
  return (
    <section id="navidad" aria-label="Temporada navideña" className="mx-auto mt-24 max-w-[1280px] px-4 md:px-6">
      <div className="grid min-h-[620px] grid-cols-1 overflow-hidden rounded-[32px] bg-xmas text-white md:grid-cols-2">
        <div className="relative min-h-[420px] md:min-h-[560px]">
          <Image
            src="/img/navidad.jpg"
            alt="Niña haciendo un corazón con las manos, con blusa celeste y pantalón azul"
            fill
            sizes="(max-width: 768px) 100vw, 640px"
            className="object-cover object-[center_30%]"
          />
        </div>

        <div className="flex flex-col justify-center px-6 py-12 md:px-14 md:py-16">
          <p className="mb-4 text-xs font-bold tracking-[0.2em] text-[#FFE3C7]">TEMPORADA NAVIDEÑA</p>
          <h2 className="font-display text-[38px] font-extrabold uppercase leading-[1.02] md:text-[56px]">Para estrenar en Navidad</h2>
          <p className="mt-5 max-w-[420px] text-lg font-medium leading-relaxed">
            Capas escocesas, denim y colores de fiesta para el 24 y el 31. Pregunta por tu talla por WhatsApp antes de que se agote.
          </p>

          <div className="mt-6 flex max-w-[440px] items-center gap-3.5 rounded-2xl bg-xmas-soft px-[18px] py-4 text-ink">
            <TruckIcon className="h-[34px] w-[34px] shrink-0" />
            <div>
              <p className="font-display text-lg font-extrabold">Envío gratis en Navidad</p>
              {/* TODO: confirmar condiciones con la clienta (monto mínimo y fechas) */}
              <p className="mt-0.5 text-[13px] leading-snug text-[#4A5260]">En tus compras de temporada a toda Colombia. Aplican condiciones.</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {tags.map((t) => (
              <span key={t} className="rounded-full border-[1.5px] border-white/75 px-3.5 py-1.5 text-[13px] font-bold">
                {t}
              </span>
            ))}
          </div>

          <a
            href={waLink("Hola, quiero ver los looks de Navidad de Rose and Blue Kids. ¿Qué tienen disponible?")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex h-[52px] items-center gap-2.5 self-start rounded-lg bg-ink px-[26px] text-[15px] font-extrabold text-white transition-transform hover:-translate-y-0.5"
          >
            Ver looks de Navidad <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
