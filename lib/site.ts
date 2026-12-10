export const site = {
  name: "Rose and Blue Kids",
  description:
    "Moda infantil con estilo para niñas, niños y bebés. Mira el catálogo, consulta tallas y pide por WhatsApp. Entregas en toda Colombia.",
  // Configura NEXT_PUBLIC_WHATSAPP_NUMBER en Vercel (ej. 573001234567)
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM || "",
  // Ciudad de la tienda (pendiente de confirmar con la clienta)
  city: process.env.NEXT_PUBLIC_CITY || "",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, ""),
};

/** Enlace de WhatsApp con el mensaje ya escrito. */
export function waLink(message = "Hola, quiero información sobre el catálogo de Rose and Blue Kids.") {
  const text = encodeURIComponent(message);
  return site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${text}` : `https://wa.me/?text=${text}`;
}

/** Mensaje para preguntar por una prenda (con talla si la eligieron). */
export function waProduct(name: string, opts: { size?: string; slug?: string } = {}) {
  const talla = opts.size ? ` en talla ${opts.size}` : "";
  const pregunta = opts.size ? "¿Está disponible?" : "¿Qué tallas tienen disponibles?";
  const enlace = opts.slug && site.url ? `\n${site.url}/producto/${opts.slug}` : "";
  return waLink(`Hola, me interesa "${name}"${talla} de Rose and Blue Kids. ${pregunta}${enlace}`);
}

/** Un solo mensaje con todas las prendas de la lista de deseos. */
export function waWishlist(names: string[]) {
  const lista = names.map((n) => `• ${n}`).join("\n");
  return waLink(`Hola, quiero preguntar por estas prendas de mi lista de deseos en Rose and Blue Kids:\n${lista}\n¿Qué tallas tienen disponibles?`);
}

export const tickerItems = [
  "Moda infantil con estilo",
  "Consulta tallas y disponibilidad por WhatsApp",
  "Entregas en toda Colombia",
  "Envío gratis en Navidad",
  "Nueva colección",
];
