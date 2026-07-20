const eur = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
});

/** Formats a numeric price (EUR) as e.g. "24,90 €". */
export function money(value: number): string {
  return eur.format(value);
}

/** Discount percentage between original and current price. */
export function discountPct(price: number, compareAt?: number): number | null {
  if (!compareAt || compareAt <= price) return null;
  return Math.round(((compareAt - price) / compareAt) * 100);
}
