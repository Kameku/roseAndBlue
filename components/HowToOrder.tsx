import { waLink } from "@/lib/site";

const steps = [
  { n: "1", bg: "bg-rose-soft", t: "Elige la prenda", d: "Recorre el catálogo y abre la que te guste." },
  { n: "2", bg: "bg-blue-soft", t: "Consulta por WhatsApp", d: "El botón envía el nombre de la prenda; tú nos dices la talla." },
  { n: "3", bg: "bg-butter", t: "Te lo enviamos", d: "Te confirmamos disponibilidad, precio y envío." },
];

export default function HowToOrder() {
  return (
    <section id="pedir" className="mx-auto mt-24 max-w-[1280px] scroll-mt-6 px-6">
      <h2 className="mb-8 text-center font-display text-[30px] font-extrabold uppercase text-[#2B3340] md:text-[44px]">Pedir es así de fácil</h2>
      <ol className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {steps.map((s) => (
          <li key={s.n} className="rounded-3xl border border-line bg-white p-7">
            <span className={`inline-flex h-12 w-12 items-center justify-center rounded-full font-display text-[22px] font-extrabold text-[#2B3340] ${s.bg}`}>{s.n}</span>
            <h3 className="mb-1.5 mt-4 text-lg font-bold text-ink">{s.t}</h3>
            <p className="leading-relaxed text-muted">{s.d}</p>
          </li>
        ))}
      </ol>
      <div className="mt-7 text-center">
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-14 items-center rounded-full bg-pastel px-8 font-bold tracking-[0.06em] text-ink transition-transform hover:-translate-y-0.5"
        >
          CONSULTAR POR WHATSAPP
        </a>
      </div>
    </section>
  );
}
