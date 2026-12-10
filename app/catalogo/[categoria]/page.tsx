import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CatalogView from "@/components/CatalogView";
import { categoryInfo, categoryOrder, isCategory } from "@/lib/catalog";

type Props = { params: Promise<{ categoria: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categoryOrder.map((categoria) => ({ categoria }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categoria } = await params;
  if (!isCategory(categoria)) return {};
  const info = categoryInfo[categoria];
  return { title: info.title, description: info.intro };
}

export default async function CategoriaPage({ params }: Props) {
  const { categoria } = await params;
  if (!isCategory(categoria)) notFound();
  return <CatalogView category={categoria} />;
}
