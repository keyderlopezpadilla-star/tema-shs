# vene.zla — Tienda online

Tienda B2C de textil, deporte y ropa laboral. Construida con **Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion**. Catálogo, filtros, ficha de producto, carrito y checkout totalmente funcionales, con **datos de ejemplo** listos para sustituir por tu API.

> Diseño original inspirado en tiendas de textil profesional. Las imágenes de ejemplo se sirven desde un servicio de placeholders (picsum.photos); las reales llegarán desde tu API.

---

## 🚀 Arranque rápido

```bash
cd venezla
npm install
npm run dev       # http://localhost:3000
```

Compilar para producción:

```bash
npm run build && npm start
```

## 📦 Despliegue (Vercel, recomendado)

1. Sube este repositorio a GitHub.
2. En [vercel.com](https://vercel.com) → **New Project** → importa el repo.
3. **Root Directory:** selecciona `venezla`.
4. Framework: Next.js (autodetectado). Deploy. Listo.

También funciona en Netlify, Cloudflare Pages o cualquier hosting con Node 18+.

---

## 🔌 Conectar tu API de productos (lo único que tienes que tocar)

Toda la web lee los datos a través de **`src/lib/api.ts`**. Es el único archivo que
debes editar para pasar de los datos de ejemplo a tu API real.

1. Crea un archivo `.env.local`:
   ```env
   NEXT_PUBLIC_API_URL=https://tu-api.com
   # API_TOKEN=xxxxx   (si tu API necesita token)
   ```
2. En `src/lib/api.ts`, sustituye el cuerpo de cada función por un `fetch(...)`:
   ```ts
   export async function getProducts(query = {}) {
     const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`, {
       next: { revalidate: 3600 }, // cache 1 h (ISR)
     });
     const data = await res.json();
     return data.map(mapApiProduct); // 👈 adapta los campos
   }
   ```
3. Adapta el "mapper" para convertir la respuesta de tu API al tipo `Product`
   (tienes un ejemplo comentado, `mapApiProduct`, dentro de `api.ts`).
   El campo clave es **`price`** = tu **precio de venta al público**.

El resto de la aplicación (páginas, carrito, filtros) **no necesita cambios**:
usa siempre los tipos definidos en `src/lib/types.ts`.

### Funciones que expone `api.ts`
| Función | Uso |
|---|---|
| `getCategories()` | Menú y home |
| `getProducts({ category, gender, search, featured })` | Categoría / búsqueda |
| `getProductByRef(ref)` | Ficha de producto |
| `getFeaturedProducts()` / `getNewProducts()` | Home |
| `getRelatedProducts(product)` | Relacionados |
| `getAllProductRefs()` | Pre-render estático de fichas |

---

## 💳 Pagos

`/checkout` incluye el flujo completo de UI (envío + pago + confirmación). Antes de
cobrar de verdad, conecta tu pasarela en la función `placeOrder` de
`src/app/checkout/page.tsx`:

- **Stripe** — `@stripe/stripe-js` + Checkout/Payment Element.
- **Redsys** — para el mercado español (TPV bancario).
- **PayPal** — `@paypal/react-paypal-js`.

---

## 🗂️ Estructura

```
venezla/
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx            # layout + fuentes + providers
│  │  ├─ page.tsx              # home
│  │  ├─ categoria/[slug]/     # listado con filtros
│  │  ├─ producto/[ref]/       # ficha de producto (+ JSON-LD)
│  │  ├─ carrito/ · checkout/ · contacto/ · buscar/
│  │  └─ not-found.tsx
│  ├─ components/              # Header, Footer, CartDrawer, ProductCard, home/*, ...
│  └─ lib/
│     ├─ api.ts                # 👈 punto de conexión con tu API
│     ├─ types.ts · products.ts · categories.ts · cart.tsx · format.ts
└─ ...
```

## ✨ Incluye

- Diseño responsive premium (mobile-first) con modo claro y animaciones sutiles.
- Cabecera fija con mega-menú, buscador y cesta con contador.
- Catálogo con filtros (color, talla, precio, ofertas) y ordenación.
- Ficha de producto con galería, selector de color/talla y cantidad.
- Carrito deslizante + página de carrito con barra de envío gratis.
- Checkout con resumen de pedido y confirmación.
- SEO: metadatos, Open Graph y datos estructurados JSON-LD de producto.
- Precios en EUR (formato español), IVA incluido.

## 🎨 Personalización rápida

- **Marca / colores:** `tailwind.config.ts` (paleta `brand`, `ink`, `paper`).
- **Envío gratis:** `FREE_SHIPPING_THRESHOLD` en `src/lib/cart.tsx`.
- **Textos y logo:** `src/components/Logo.tsx`, `AnnouncementBar.tsx`, `Footer.tsx`.
