import type { Category } from "./types";

/**
 * Category tree for the storefront navigation.
 * When you connect your API, replace this with data from `getCategories()`
 * in `src/lib/api.ts`.
 */
export const categories: Category[] = [
  {
    slug: "hombre",
    name: "Hombre",
    description: "Camisetas, polos, sudaderas y pantalones para el día a día.",
    image: "https://picsum.photos/seed/venezla-cat-hombre/1200/1500",
    group: "colecciones",
  },
  {
    slug: "mujer",
    name: "Mujer",
    description: "Básicos y prendas técnicas con corte y ajuste femenino.",
    image: "https://picsum.photos/seed/venezla-cat-mujer/1200/1500",
    group: "colecciones",
  },
  {
    slug: "nino",
    name: "Niño/a",
    description: "Ropa cómoda y resistente pensada para los más pequeños.",
    image: "https://picsum.photos/seed/venezla-cat-nino/1200/1500",
    group: "colecciones",
  },
  {
    slug: "deporte",
    name: "Deporte",
    description: "Camisetas técnicas, conjuntos y cortavientos para entrenar.",
    image: "https://picsum.photos/seed/venezla-cat-deporte/1200/1500",
    group: "colecciones",
  },
  {
    slug: "abrigos",
    name: "Abrigos",
    description: "Softshell, chalecos, parkas y chubasqueros para el frío.",
    image: "https://picsum.photos/seed/venezla-cat-abrigos/1200/1500",
    group: "colecciones",
  },
  {
    slug: "laboral",
    name: "Ropa laboral",
    description: "Uniformes cómodos, seguros y con diseño para tu negocio.",
    image: "https://picsum.photos/seed/venezla-cat-laboral/1200/1500",
    group: "laboral",
  },
  {
    slug: "alta-visibilidad",
    name: "Alta visibilidad",
    description: "Prendas reflectantes certificadas para máxima seguridad.",
    image: "https://picsum.photos/seed/venezla-cat-hv/1200/1500",
    group: "laboral",
  },
  {
    slug: "calzado",
    name: "Calzado",
    description: "Zapatillas urbanas y calzado laboral resistente.",
    image: "https://picsum.photos/seed/venezla-cat-calzado/1200/1500",
    group: "laboral",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
