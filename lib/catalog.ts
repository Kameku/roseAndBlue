export type Category = "ninas" | "ninos" | "bebes" | "accesorios";

export type Product = {
  slug: string;
  name: string;
  image: string;
  alt: string;
  category: Category;
  description: string;
  /** Tallas disponibles. Vacío = se consultan por WhatsApp. */
  sizes?: string[];
  badge?: string;
  /** Aparece en el carrusel "Favoritos de la temporada". */
  featured?: boolean;
};

export const categoryInfo: Record<Category, { name: string; title: string; intro: string; image: string; bg: string }> = {
  ninas: {
    name: "Niñas",
    title: "Ropa para niñas",
    intro: "Blusas con detalles, capas escocesas, buzos crop y camisetas con estampados que ellas mismas quieren ponerse.",
    image: "/img/camiseta-perrito.jpg",
    bg: "bg-rose-soft",
  },
  ninos: {
    name: "Niños",
    title: "Ropa para niños",
    intro: "Buzos con textura, joggers cómodos y camisetas con estampados divertidos para el colegio y el fin de semana.",
    image: "/img/camiseta-camara.jpg",
    bg: "bg-blue-soft",
  },
  bebes: {
    name: "Bebés",
    title: "Ropa para bebés",
    intro: "Prendas suaves y fáciles de poner para los más pequeños de la casa.",
    image: "/img/camiseta-astronauta.jpg",
    bg: "bg-butter",
  },
  accesorios: {
    name: "Accesorios",
    title: "Accesorios",
    intro: "Bolsos y detalles para completar el look.",
    image: "/img/bolso-osito.jpg",
    bg: "bg-grey-soft",
  },
};

export const categoryOrder: Category[] = ["ninas", "ninos", "bebes", "accesorios"];

// TODO: completar tallas (sizes) y agregar el resto del inventario cuando la clienta envíe la lista.
export const products: Product[] = [
  {
    slug: "buzo-crop-rosado",
    name: "Buzo crop rosado",
    image: "/img/buzo-crop-rosado.jpg",
    alt: "Niña con buzo crop rosado y pantalón denim de bota ancha",
    category: "ninas",
    description: "Buzo corto en tejido acanalado rosa pastel, de cuello alto y mangas globo con puño elástico. Combina con denim de bota ancha.",
    featured: true,
  },
  {
    slug: "buzo-acolchado-jean",
    name: "Buzo acolchado + jean",
    image: "/img/buzo-acolchado-jean.jpg",
    alt: "Bebé con buzo azul acolchado de detalles amarillos y jean desteñido",
    category: "bebes",
    description: "Buzo azul oscuro acolchado en rombos, con capota forrada, puños, resorte y cordón en amarillo. Va con jean desteñido con rotos.",
    badge: "EL MÁS PEDIDO",
    featured: true,
  },
  {
    slug: "camiseta-perrito",
    name: "Camiseta Perrito",
    image: "/img/camiseta-perrito.jpg",
    alt: "Niña con camiseta amarilla de perrito y pantalón azul",
    category: "ninas",
    description: "Camiseta amarilla con estampado de perrito en azul y hombros descubiertos con ribete.",
    featured: true,
  },
  {
    slug: "camiseta-astronauta",
    name: "Camiseta Astronauta",
    image: "/img/camiseta-astronauta.jpg",
    alt: "Niño pequeño con camiseta roja de astronauta y jean negro",
    category: "bebes",
    description: "Camiseta roja de algodón con estampado de astronauta dibujado a mano. En la foto, con jean negro deslavado de bota deshilachada.",
    featured: true,
  },
  {
    slug: "capa-escocesa",
    name: "Capa escocesa",
    image: "/img/capa-escocesa.jpg",
    alt: "Niña sentada con capa de cuadros rojo y negro y pantalón azul de moños",
    category: "ninas",
    description: "Capa corta de cuadros rojo y negro, con vivo de cuadritos en el cuello y lazo negro al frente. Ideal para diciembre.",
  },
  {
    slug: "camiseta-gatito",
    name: "Camiseta Gatito",
    image: "/img/camiseta-gatito.jpg",
    alt: "Niña con camiseta blanca de gatito y hombros descubiertos",
    category: "ninas",
    description: "Camiseta blanco hueso con estampado de gatito y moño rosado, y hombros descubiertos con ribete rosado.",
  },
  {
    slug: "blusa-celeste-corazones",
    name: "Blusa celeste de corazones",
    image: "/img/navidad.jpg",
    alt: "Niña haciendo un corazón con las manos, con blusa celeste a rayas y pantalón azul",
    category: "ninas",
    description: "Blusa celeste de rayas finas con cuello de ondas, mangas abullonadas y botones en forma de corazón.",
  },
  {
    slug: "blusa-lila-short",
    name: "Blusa lila + short tenis",
    image: "/img/blusa-lila-short.jpg",
    alt: "Niña sentada con blusa lila de botones de corazón y short denim con estampado de tenis",
    category: "ninas",
    description: "Blusa lila de rayas finas con cuello redondo y botones de corazón, con short tipo denim estampado con un par de tenis.",
  },
  {
    slug: "buzo-texturizado-jogger",
    name: "Buzo texturizado + jogger",
    image: "/img/buzo-texturizado-jogger.jpg",
    alt: "Niño con buzo gris de textura y jogger crema",
    category: "ninos",
    description: "Buzo gris con textura en zigzag y detalles azul cobalto en capota, puños y resorte. Jogger crema con franjas azules en los bolsillos.",
  },
  {
    slug: "camiseta-camara",
    name: "Camiseta Cámara",
    image: "/img/camiseta-camara.jpg",
    alt: "Niño con camiseta gris jaspeada con estampado de cámara",
    category: "ninos",
    description: "Camiseta gris jaspeada con estampado de cámara fotográfica. En la foto, con jogger crema.",
  },
  {
    slug: "bolso-osito",
    name: "Bolso osito",
    image: "/img/bolso-osito.jpg",
    alt: "Bolso de tweed con asa de perlas, flores y osito de peluche",
    category: "accesorios",
    description: "Bolso de tweed con asa de perlas, flores en relieve y un osito de peluche colgante.",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const byCategory = (c: Category) => products.filter((p) => p.category === c);
export const featured = products.filter((p) => p.featured);
export const isCategory = (v: string): v is Category => (categoryOrder as string[]).includes(v);
