import type { Metadata } from "next";
import WishlistView from "@/components/WishlistView";

export const metadata: Metadata = {
  title: "Lista de deseos",
  description: "Las prendas que guardaste en Rose and Blue Kids. Pídelas todas por WhatsApp en un solo mensaje.",
  robots: { index: false },
};

export default function ListaDeseosPage() {
  return <WishlistView />;
}
