import Image from "next/image";

export default function Hero() {
  return (
    <section aria-label="Nueva colección" className="mx-auto max-w-[1392px] px-4 pt-1 md:px-6">
      <div className="relative flex flex-col overflow-hidden rounded-[32px] bg-[#EFE6DA] md:aspect-video md:min-h-[560px] md:flex-row md:items-center">
        <div className="relative h-[380px] w-full md:absolute md:inset-0 md:h-full">
          <Image
            src="/img/hero-coleccion.jpg"
            alt="Niños con looks de la nueva colección Rose and Blue Kids"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1392px"
            className="object-cover object-[78%_center] md:object-right"
          />
        </div>

        <div className="relative max-w-[560px] px-6 py-8 font-display md:py-14 md:pl-16 md:pr-0">
          <p className="mb-4 text-xs font-bold tracking-[0.18em] text-[#2B3340]">MODA INFANTIL CON ESTILO</p>
          <h1 className="text-[40px] font-extrabold uppercase leading-none tracking-[-0.02em] text-ink md:text-[56px] xl:text-[64px]">
            Estilo de grandes, hecho para pequeños
          </h1>
          <p className="mt-5 max-w-[380px] font-sans text-base leading-relaxed text-[#3E4552]">
            Denim, cuadros y acolchados con detalles de color. Elige, consulta tallas y pide por WhatsApp.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#destacados" className="inline-flex h-[50px] items-center gap-2.5 rounded-lg bg-ink px-6 text-sm font-bold text-white transition-transform hover:-translate-y-0.5">
              Ver colección <span aria-hidden="true">→</span>
            </a>
            <a href="#look" className="inline-flex h-[50px] items-center rounded-lg border-[1.5px] border-ink px-6 text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-white">
              Arma el look
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
