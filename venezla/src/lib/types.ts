export type Gender = "hombre" | "mujer" | "nino" | "unisex";

export interface ProductColor {
  name: string;
  hex: string;
  /** Optional color-specific hero image. Falls back to product.images[0]. */
  image?: string;
}

export interface Product {
  id: string;
  /** Reference code shown in the catalog, e.g. "6613". */
  ref: string;
  name: string;
  slug: string;
  /** Primary category slug. */
  category: string;
  /** All category slugs this product belongs to. */
  categories: string[];
  gender: Gender;
  /** Retail price for the public, in EUR. */
  price: number;
  /** Optional original price when on sale. */
  compareAtPrice?: number;
  description: string;
  features: string[];
  images: string[];
  colors: ProductColor[];
  sizes: string[];
  /** Whether the product can be purchased. Defaults to true when unknown. */
  available: boolean;
  /** Optional total stock units (informational). */
  stock?: number;
  /** Sizes that are temporarily out of stock. */
  soldOutSizes: string[];
  badges: string[];
  rating: number;
  reviews: number;
  featured: boolean;
  new: boolean;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  image: string;
  /** Groups categories in the header mega menu. */
  group: "colecciones" | "laboral";
}

export interface CartItem {
  key: string;
  productId: string;
  ref: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  color?: string;
  size?: string;
  qty: number;
}

export interface ProductQuery {
  category?: string;
  gender?: Gender;
  search?: string;
  featured?: boolean;
}
