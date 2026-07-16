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
 *     badges: row.badges ?? [],
 *     rating: row.rating ?? 5,
 *     reviews: row.reviews ?? 0,
 *     featured: Boolean(row.featured),
 *     new: Boolean(row.is_new),
 *   };
 * }
 */

export async function getCategories(): Promise<Category[]> {
  // if (API_URL) { const res = await fetch(`${API_URL}/categories`); return (await res.json()).map(mapApiCategory); }
  return fromMock(mockCategories);
}

export async function getProducts(query: ProductQuery = {}): Promise<Product[]> {
  // if (API_URL) { const res = await fetch(`${API_URL}/products?...`); return (await res.json()).map(mapApiProduct); }
  let list = mockProducts;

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
  // if (API_URL) { const res = await fetch(`${API_URL}/products/${ref}`); return mapApiProduct(await res.json()); }
  return fromMock(mockProducts.find((p) => p.ref === ref));
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return fromMock(mockProducts.find((p) => p.slug === slug));
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  const list = mockProducts.filter((p) => p.featured).slice(0, limit);
  return fromMock(list);
}

export async function getNewProducts(limit = 8): Promise<Product[]> {
  const list = mockProducts.filter((p) => p.new).slice(0, limit);
  return fromMock(list);
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const list = mockProducts
    .filter((p) => p.id !== product.id && p.categories.some((c) => product.categories.includes(c)))
    .slice(0, limit);
  return fromMock(list);
}

/** All reference codes — used to statically pre-render product pages. */
export async function getAllProductRefs(): Promise<string[]> {
  return fromMock(mockProducts.map((p) => p.ref));
}

export { API_URL };
