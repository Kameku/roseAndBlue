import Image from "next/image";

export default function LooksBanner() {
  return (
    <section id="look" className="mx-auto mt-24 max-w-[1280px] scroll-mt-6 px-4 md:px-6">
      <div className="overflow-hidden rounded-[28px] bg-rose-soft px-6 pt-10 md:px-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:gap-8">
          <h2 className="font-display text-[32px] font-extrabold uppercase leading-[1.05] text-rose-dark md:text-[48px]">
            Looks con
            <br />
            personalidad propia
          </h2>
          <div className="max-w-[380px]">
            <p className="leading-relaxed text-rose-text">
              Tendencias de adulto en telas cómodas: camisas denim, cuadros escoceses y buzos con color, para que se vistan a su gusto y jueguen sin pensar en la ropa.
            </p>
            <a href="#destacados" className="mt-3.5 inline-block text-[13px] font-bold tracking-[0.08em] text-rose-dark">
              VER LOS LOOKS →
            </a>
          </div>
        </div>
        <div className="relative mt-8 h-[300px] overflow-hidden rounded-t-3xl bg-[#EFD3E2] md:h-[440px]">
          <Image
            src="/img/looks-banner.jpg"
            alt="Niña sentada en la alfombra con blusa lila de botones de corazón y short denim"
            fill
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="object-cover object-[70%_45%]"
          />
        </div>
      </div>
    </section>
  );
}
