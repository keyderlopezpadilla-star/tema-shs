import type { Category, Product, ProductQuery } from "./types";
import { products as mockProducts } from "./products";
import { categories as mockCategories } from "./categories";

/**
 * ======================================================================
 *  DATA ACCESS LAYER  —  THIS IS THE ONLY FILE YOU EDIT TO CONNECT YOUR API
 * ======================================================================
 *
 * Every page/component fetches data through these functions. Right now they
 * return the local mock catalog so the site works immediately. To go live
 * with the Roly API:
 *
 *   1. Set NEXT_PUBLIC_API_URL (and any token) in `.env.local`.
 *   2. Replace the body of each function below with a real `fetch(...)`.
 *   3. Map the API response fields to the `Product` / `Category` shape
 *      defined in `src/lib/types.ts` (see `mapApiProduct` example).
 *
 * The rest of the app does not need to change.
 * ----------------------------------------------------------------------
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL;

/** Neutral placeholder used when a product has no usable image. */
export const PLACEHOLDER_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='900' height='1125'><rect width='100%' height='100%' fill='%23efece6'/><text x='50%' y='50%' font-family='sans-serif' font-size='40' fill='%23b7b2a8' text-anchor='middle' dominant-baseline='middle'>vene.zla</text></svg>`
  );

/**
 * Normalizes any product (mock OR from your API) into a safe, complete shape.
 *
 * IMPORTANT: run every product coming from your API through this function.
 * It guarantees:
 *   - `available` is TRUE unless the API explicitly says `available: false`
 *     or `stock` is 0  → this fixes items wrongly showing "No disponible".
 *   - `images`, `colors`, `sizes`, `soldOutSizes`, `features`, `badges`
 *     are always arrays (never undefined) → prevents render/load crashes.
 */
export function normalizeProduct(input: Partial<Product> & { id: string; ref: string; name: string }): Product {
  const images = Array.isArray(input.images) && input.images.length > 0 ? input.images : [PLACEHOLDER_IMAGE];
  const stock = typeof input.stock === "number" ? input.stock : undefined;
  // Available unless explicitly false, or stock is a number and is 0.
  const available = input.available !== false && stock !== 0;

  return {
    id: input.id,
    ref: input.ref,
    name: input.name,
    slug: input.slug || `${input.name.toLowerCase().replace(/\s+/g, "-")}-${input.ref}`,
    category: input.category || (input.categories?.[0] ?? "hombre"),
    categories: input.categories?.length ? input.categories : input.category ? [input.category] : [],
    gender: input.gender || "unisex",
    price: Number(input.price ?? 0),
    compareAtPrice: input.compareAtPrice ? Number(input.compareAtPrice) : undefined,
    description: input.description ?? "",
    features: input.features ?? [],
    images,
    colors: input.colors ?? [],
    sizes: input.sizes ?? [],
    available,
    stock,
    soldOutSizes: input.soldOutSizes ?? [],
    badges: input.badges ?? [],
    rating: typeof input.rating === "number" ? input.rating : 5,
    reviews: typeof input.reviews === "number" ? input.reviews : 0,
    featured: Boolean(input.featured),
    new: Boolean(input.new),
  };
}

// Simulate network latency in dev so loading states feel real (optional).
async function fromMock<T>(value: T): Promise<T> {
  return value;
}

/**
 * Example mapper — adapt the keys on the right to match your API payload.
 *
 * function mapApiProduct(row: any): Product {
 *   return {
 *     id: String(row.id),
 *     ref: row.reference,
 *     name: row.name,
 *     slug: `${slugify(row.name)}-${row.reference}`,
 *     category: row.category_slug,
 *     categories: row.categories ?? [row.category_slug],
 *     gender: row.gender ?? "unisex",
 *     price: Number(row.retail_price),        // <-- your public price
 *     compareAtPrice: row.old_price ? Number(row.old_price) : undefined,
 *     description: row.description ?? "",
 *     features: row.features ?? [],
 *     images: row.images?.map((i: any) => i.url) ?? [],
 *     colors: row.colors?.map((c: any) => ({ name: c.name, hex: c.hex, image: c.image })) ?? [],
 *     sizes: row.sizes ?? [],
 *     stock: row.stock,                       // number of units (optional)
 *     available: row.stock == null ? true : row.stock > 0, // <-- key: default TRUE
 *     soldOutSizes: row.sold_out_sizes ?? [],
 *     badges: row.badges ?? [],
 *     rating: row.rating ?? 5,
 *     reviews: row.reviews ?? 0,
 *     featured: Boolean(row.featured),
 *     new: Boolean(row.is_new),
 *   };
 *   // then: return normalizeProduct(mapped);
 * }
 */

export async function getCategories(): Promise<Category[]> {
  // if (API_URL) { const res = await fetch(`${API_URL}/categories`); return (await res.json()).map(mapApiCategory); }
  return fromMock(mockCategories);
}

/** Every product returned by this layer is normalized (see normalizeProduct). */
const catalog: Product[] = mockProducts.map(normalizeProduct);

export async function getProducts(query: ProductQuery = {}): Promise<Product[]> {
  // if (API_URL) { const res = await fetch(`${API_URL}/products?...`); return (await res.json()).map(mapApiProduct).map(normalizeProduct); }
  let list = catalog;

  if (query.category) {
    list = list.filter((p) => p.categories.includes(query.category!));
  }
  if (query.gender) {
    list = list.filter((p) => p.gender === query.gender || p.gender === "unisex");
  }
  if (query.featured) {
    list = list.filter((p) => p.featured);
  }
  if (query.search) {
    const q = query.search.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.ref.includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }
  return fromMock(list);
}

export async function getProductByRef(ref: string): Promise<Product | undefined> {
  // if (API_URL) { const res = await fetch(`${API_URL}/products/${ref}`); return normalizeProduct(mapApiProduct(await res.json())); }
  return fromMock(catalog.find((p) => p.ref === ref));
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return fromMock(catalog.find((p) => p.slug === slug));
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  const list = catalog.filter((p) => p.featured).slice(0, limit);
  return fromMock(list);
}

export async function getNewProducts(limit = 8): Promise<Product[]> {
  const list = catalog.filter((p) => p.new).slice(0, limit);
  return fromMock(list);
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const list = catalog
    .filter((p) => p.id !== product.id && p.categories.some((c) => product.categories.includes(c)))
    .slice(0, limit);
  return fromMock(list);
}

/** All reference codes — used to statically pre-render product pages. */
export async function getAllProductRefs(): Promise<string[]> {
  return fromMock(mockProducts.map((p) => p.ref));
}

export { API_URL };
