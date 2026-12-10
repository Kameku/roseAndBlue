import type { Metadata } from "next";
import CatalogView from "@/components/CatalogView";

export const metadata: Metadata = {
  title: "Catálogo",
  description: "Catálogo de ropa infantil Rose and Blue Kids: niñas, niños, bebés y accesorios. Consulta tallas y pide por WhatsApp.",
};

export default function CatalogoPage() {
  return <CatalogView />;
}
