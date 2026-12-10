# Rose and Blue Kids · Catálogo web

Página catálogo de Rose and Blue Kids hecha con **Next.js + Tailwind**, lista para publicar en **Vercel**.
Es la versión para mostrarle a la clienta; si más adelante se necesita, el contenido se puede pasar a WordPress (o usar WordPress como gestor y esta página como diseño).

## 1. Correr en local

```bash
npm install
cp .env.example .env.local   # y llenar los datos
npm run dev                  # http://localhost:3000
```

## 2. Variables (.env.local y en Vercel)

| Variable | Para qué | Ejemplo |
|---|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Número al que llegan todos los botones de WhatsApp (con indicativo, sin + ni espacios) | `573001234567` |
| `NEXT_PUBLIC_INSTAGRAM` | Usuario de Instagram en el pie de página | `roseandbluekids` |
| `NEXT_PUBLIC_CITY` | Ciudad de la tienda en el pie de página (vacío = "Envíos a toda Colombia") | `Bogotá` |
| `NEXT_PUBLIC_SITE_URL` | URL final, para la imagen al compartir en redes | `https://roseandblue.vercel.app` |

Sin número de WhatsApp, los botones abren WhatsApp pero sin destinatario.

## 3. Publicar en Vercel

**Opción A · GitHub (recomendada):**
1. `git init && git add . && git commit -m "Catálogo Rose and Blue Kids"`
2. Crear el repo en GitHub y hacer `git push`.
3. En vercel.com → *Add New Project* → importar el repo (Vercel detecta Next.js solo).
4. En *Settings → Environment Variables* agregar las variables del punto 2 y volver a desplegar.

**Opción B · Desde la terminal:**
```bash
npx vercel          # primera vez: vista previa
npx vercel --prod   # producción
```

## 4. Dónde se cambia cada cosa

| Qué | Archivo |
|---|---|
| Número de WhatsApp, mensajes, textos de la barra que gira | `lib/site.ts` |
| Prendas, categorías, tallas, etiquetas y cuáles salen en el carrusel | `lib/catalog.ts` |
| Fotos | `public/img/` |
| Colores y fuentes | `app/globals.css` (bloque `@theme`) |
| Cada sección de la página | `components/` |

### Páginas

| Ruta | Qué es |
|---|---|
| `/` | Inicio |
| `/catalogo` | Todas las prendas, con filtros por categoría |
| `/catalogo/ninas` · `/ninos` · `/bebes` · `/accesorios` | Cada categoría |
| `/producto/[slug]` | Ficha de cada prenda: foto, descripción, tallas (si se cargan), pedir por WhatsApp y guardar |
| `/lista-de-deseos` | Prendas guardadas con el corazón (se guardan en el navegador del cliente) y botón para pedir toda la lista en un solo WhatsApp |

### Agregar una prenda
1. Pon la foto en `public/img/` (vertical, idealmente 1200 × 1600).
2. En `lib/catalog.ts` agrega un bloque en `products` con `slug`, `name`, `image`, `alt`, `category` y `description`.
3. Opcional: `sizes: ["2", "4", "6"]` para mostrar las tallas en la ficha, `badge` para una etiqueta y `featured: true` para que salga en el carrusel del inicio.

La página de cada prenda se crea sola.

Orden de la página de inicio (`app/page.tsx`): barra que gira → menú → hero → recién llegados → favoritos (carrusel) → Navidad → looks → categorías → cómo pedir → pie de página.

## 5. Pendientes antes de publicar

1. Número de WhatsApp e Instagram de la tienda.
2. Condiciones del **envío gratis en Navidad** (monto mínimo y fechas). Hoy dice "Aplican condiciones".
3. Ciudad de la tienda.
4. Logo en alta resolución o vector (el actual mide 440 px).
5. Foto de **Niños** (`camiseta-camara.jpg`) en alta resolución.
6. Licencias de las prendas con personajes (Minnie, Snoopy) antes de mostrarlas.
7. Lista completa de prendas con sus tallas (hoy hay 11 con foto). La tarjeta azul de categorías cuenta las prendas del catálogo automáticamente.
8. Fotos en alta de la camiseta Gatito (hoy es una captura pequeña).
