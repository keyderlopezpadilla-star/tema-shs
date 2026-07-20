import type { Product, ProductColor, Gender } from "./types";

/**
 * MOCK CATALOG
 * ------------
 * This is placeholder data so the whole storefront works out of the box.
 * When your Roly API is ready, you only need to edit `src/lib/api.ts` and
 * map the API response to the `Product` shape defined in `src/lib/types.ts`.
 * Nothing in the UI reads this file directly — everything goes through api.ts.
 */

const PALETTE: ProductColor[] = [
  { name: "Negro", hex: "#14141a" },
  { name: "Blanco", hex: "#f2f2ee" },
  { name: "Marino", hex: "#1d2b4d" },
  { name: "Rojo", hex: "#cf2233" },
  { name: "Royal", hex: "#2a5bd7" },
  { name: "Verde botella", hex: "#1f4a37" },
  { name: "Gris vigoré", hex: "#9a9ea6" },
  { name: "Coral", hex: "#ff4d2d" },
  { name: "Amarillo A.V.", hex: "#e4f000" },
  { name: "Arena", hex: "#cbb994" },
];

const SIZES_APPAREL = ["XS", "S", "M", "L", "XL", "XXL"];
const SIZES_KIDS = ["4", "6", "8", "10", "12"];
const SIZES_SHOE = ["39", "40", "41", "42", "43", "44", "45"];

interface Seed {
  name: string;
  ref: string;
  category: string;
  extraCategories?: string[];
  gender: Gender;
  price: number;
  compareAtPrice?: number;
  kind: "apparel" | "kids" | "shoe";
  description: string;
  features: string[];
  colorCount: number;
  featured?: boolean;
  isNew?: boolean;
}

const SEEDS: Seed[] = [
  { name: "FLEXAR", ref: "6613", category: "deporte", extraCategories: ["hombre"], gender: "hombre", price: 24.9, kind: "apparel", description: "Camiseta técnica de manga corta en tejido transpirable de secado rápido, ideal para entrenamiento y uso diario.", features: ["Tejido técnico 100% poliéster", "Secado rápido", "Cuello redondo reforzado"], colorCount: 6, featured: true, isNew: true },
  { name: "VENTOR", ref: "0312", category: "hombre", gender: "hombre", price: 19.9, kind: "apparel", description: "Polo clásico de piqué con un ajuste moderno y acabado premium. Un básico imprescindible del armario.", features: ["Piqué 100% algodón peinado", "Cuello y puños de canalé", "Tapeta con tres botones"], colorCount: 7, featured: true },
  { name: "DRIBE", ref: "6709", category: "deporte", extraCategories: ["mujer"], gender: "unisex", price: 29.9, compareAtPrice: 39.9, kind: "apparel", description: "Conjunto deportivo ligero y elástico que acompaña el movimiento sin restricciones.", features: ["Tejido elástico 4 vías", "Costuras planas", "Corte ergonómico"], colorCount: 5, featured: true },
  { name: "GLADIUS", ref: "0435", category: "abrigos", extraCategories: ["hombre"], gender: "hombre", price: 59.9, kind: "apparel", description: "Chaqueta softshell resistente al viento y al agua con membrana transpirable de tres capas.", features: ["Membrana softshell 3 capas", "Repelente al agua", "Capucha ajustable"], colorCount: 4, featured: true, isNew: true },
  { name: "WOS", ref: "6441", category: "mujer", gender: "mujer", price: 22.5, kind: "apparel", description: "Camiseta entallada de tacto suave con corte femenino y cuello a la caja.", features: ["Algodón peinado 150 g", "Corte entallado", "Etiqueta desmontable"], colorCount: 8, featured: true },
  { name: "URUS", ref: "0436", category: "hombre", gender: "hombre", price: 34.9, kind: "apparel", description: "Sudadera con capucha de felpa perchada, cálida y con un acabado urbano.", features: ["Felpa 280 g/m²", "Bolsillo canguro", "Cordón a tono"], colorCount: 6, featured: true },
  { name: "DOME", ref: "6704", category: "deporte", gender: "unisex", price: 27.9, kind: "apparel", description: "Cortavientos plegable ultraligero que cabe en su propio bolsillo.", features: ["Nylon ripstop", "Plegable", "Reflectantes de seguridad"], colorCount: 5, isNew: true },
  { name: "VALIER", ref: "0437", category: "abrigos", extraCategories: ["mujer"], gender: "mujer", price: 49.9, kind: "apparel", description: "Chaleco acolchado con relleno térmico ligero, perfecto para entretiempo.", features: ["Relleno térmico", "Cuello alto", "Bolsillos con cremallera"], colorCount: 4 },
  { name: "OTTO", ref: "6702", category: "nino", gender: "nino", price: 16.9, kind: "kids", description: "Camiseta infantil resistente al lavado, cómoda para el día a día y el cole.", features: ["Algodón resistente", "Cuello elástico", "Colores sólidos"], colorCount: 6, featured: true },
  { name: "STRATOS", ref: "0434", category: "hombre", gender: "hombre", price: 39.9, compareAtPrice: 49.9, kind: "apparel", description: "Chaqueta ligera transpirable con paneles de ventilación y ajuste deportivo.", features: ["Tejido transpirable", "Paneles de malla", "Cremallera completa"], colorCount: 4, isNew: true },
  { name: "CHOW", ref: "6561", category: "mujer", gender: "mujer", price: 25.9, kind: "apparel", description: "Sudadera con cuello redondo de línea limpia y tacto premium.", features: ["Mezcla algodón-poliéster", "Interior cepillado", "Ribetes elásticos"], colorCount: 7 },
  { name: "THEMA", ref: "0433", category: "deporte", gender: "unisex", price: 21.9, kind: "apparel", description: "Camiseta técnica de tejido reciclado con gestión de la humedad.", features: ["Poliéster reciclado", "Antibacteriano", "Ligera y fresca"], colorCount: 8, featured: true },
  { name: "ARTIC", ref: "6414", category: "abrigos", extraCategories: ["hombre"], gender: "hombre", price: 79.9, kind: "apparel", description: "Parka impermeable con forro cálido, sellado de costuras y capucha desmontable.", features: ["Impermeable 5.000 mm", "Costuras selladas", "Forro térmico"], colorCount: 3, isNew: true },
  { name: "EMIN", ref: "5707", category: "laboral", gender: "unisex", price: 32.9, kind: "apparel", description: "Camisa de trabajo resistente con refuerzos y bolsillos multiusos.", features: ["Tejido resistente", "Refuerzos en codos", "Bolsillos portaherramientas"], colorCount: 4, featured: true },
  { name: "BELLAGIO", ref: "6416", category: "mujer", gender: "mujer", price: 44.9, kind: "apparel", description: "Blazer de punto con caída elegante, versátil para oficina o eventos.", features: ["Punto milano", "Forro interior", "Botón forrado"], colorCount: 4 },
  { name: "TITAN", ref: "0325", category: "laboral", extraCategories: ["alta-visibilidad"], gender: "unisex", price: 38.9, kind: "apparel", description: "Chaqueta de alta visibilidad certificada EN ISO 20471 con bandas reflectantes.", features: ["Certificada EN ISO 20471", "Bandas reflectantes", "Cierre de cremallera"], colorCount: 2, featured: true },
  { name: "SALT", ref: "8386", category: "calzado", gender: "unisex", price: 54.9, compareAtPrice: 69.9, kind: "shoe", description: "Zapatilla urbana ligera con suela amortiguada y upper transpirable.", features: ["Suela EVA amortiguada", "Upper de malla", "Plantilla acolchada"], colorCount: 5, featured: true, isNew: true },
  { name: "PEARL", ref: "8387", category: "calzado", extraCategories: ["mujer"], gender: "mujer", price: 49.9, kind: "shoe", description: "Sneaker minimalista de líneas limpias que combina con todo.", features: ["Diseño minimalista", "Cierre de cordones", "Suela flexible"], colorCount: 4 },
  { name: "IRON", ref: "8389", category: "calzado", extraCategories: ["laboral"], gender: "unisex", price: 64.9, kind: "shoe", description: "Zapato de seguridad S3 con puntera y plantilla antiperforación.", features: ["Puntera de composite", "Plantilla antiperforación", "Suela antideslizante"], colorCount: 2, featured: true },
  { name: "ROCK", ref: "8390", category: "laboral", extraCategories: ["hombre"], gender: "hombre", price: 42.9, kind: "apparel", description: "Pantalón de trabajo multibolsillos elástico y muy resistente al desgaste.", features: ["Refuerzo en rodillas", "Multibolsillos", "Cintura elástica"], colorCount: 4 },
  { name: "LUA", ref: "8391", category: "nino", gender: "nino", price: 24.9, kind: "kids", description: "Sudadera infantil suave con capucha y bolsillo frontal.", features: ["Felpa suave", "Capucha forrada", "Puños elásticos"], colorCount: 5 },
  { name: "ONYX", ref: "8392", category: "hombre", gender: "hombre", price: 18.9, kind: "apparel", description: "Camiseta básica de algodón orgánico con cuello reforzado, esencial y sostenible.", features: ["Algodón 100% orgánico", "Cuello reforzado", "Tacto suave"], colorCount: 9, featured: true },
  { name: "OPAL", ref: "8393", category: "mujer", extraCategories: ["deporte"], gender: "mujer", price: 28.9, kind: "apparel", description: "Legging deportivo de compresión con cintura alta y tejido opaco.", features: ["Compresión media", "Cintura alta", "Tejido opaco"], colorCount: 5, isNew: true },
  { name: "GARNET", ref: "8394", category: "abrigos", gender: "unisex", price: 89.9, compareAtPrice: 109.9, kind: "apparel", description: "Abrigo acolchado premium con relleno cálido y acabado mate resistente al agua.", features: ["Relleno cálido", "Acabado mate", "Repelente al agua"], colorCount: 3, featured: true },
];

function pickColors(count: number, seedRef: string): ProductColor[] {
  const start = parseInt(seedRef.slice(-2), 10) % PALETTE.length;
  const picked: ProductColor[] = [];
  for (let i = 0; i < count; i++) {
    picked.push(PALETTE[(start + i) % PALETTE.length]);
  }
  return picked;
}

function sizesFor(kind: Seed["kind"]): string[] {
  if (kind === "shoe") return SIZES_SHOE;
  if (kind === "kids") return SIZES_KIDS;
  return SIZES_APPAREL;
}

function buildProduct(seed: Seed): Product {
  const slug = `${seed.name.toLowerCase().replace(/\s+/g, "-")}-${seed.ref}`;
  const images = Array.from({ length: 4 }, (_, i) =>
    `https://picsum.photos/seed/venezla-${seed.ref}-${i}/900/1125`
  );
  const colors = pickColors(seed.colorCount, seed.ref);
  const badges: string[] = [];
  if (seed.compareAtPrice) badges.push("oferta");
  if (seed.isNew) badges.push("nuevo");

  return {
    id: `p-${seed.ref}`,
    ref: seed.ref,
    name: seed.name,
    slug,
    category: seed.category,
    categories: [seed.category, ...(seed.extraCategories ?? [])],
    gender: seed.gender,
    price: seed.price,
    compareAtPrice: seed.compareAtPrice,
    description: seed.description,
    features: seed.features,
    images,
    colors,
    sizes: sizesFor(seed.kind),
    available: true,
    stock: 25 + (parseInt(seed.ref, 10) % 120),
    soldOutSizes: [],
    badges,
    rating: Math.round((4.3 + (parseInt(seed.ref, 10) % 6) / 10) * 10) / 10,
    reviews: 12 + (parseInt(seed.ref, 10) % 180),
    featured: Boolean(seed.featured),
    new: Boolean(seed.isNew),
  };
}

export const products: Product[] = SEEDS.map(buildProduct);
