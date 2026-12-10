import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-[720px] px-6 py-24 text-center">
      <p className="font-hand text-4xl text-[#A8436F]">¡Uy!</p>
      <h1 className="mt-2 font-display text-[40px] font-extrabold uppercase leading-none text-ink">Esta página no existe</h1>
      <p className="mt-4 text-muted">Puede que la prenda ya no esté en el catálogo o que el enlace esté mal escrito.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/catalogo" className="inline-flex h-[52px] items-center rounded-lg bg-ink px-6 font-bold text-white">Ver el catálogo</Link>
        <Link href="/" className="inline-flex h-[52px] items-center rounded-lg border-[1.5px] border-ink px-6 font-bold text-ink">Ir al inicio</Link>
      </div>
    </main>
  );
}
