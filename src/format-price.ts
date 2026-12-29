// Валюта одна на весь застосунок, тому в Product її немає.
const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

/** Ціна з найменших одиниць валюти (центів) у вигляді для Guest: 745 → «$7.45». */
export function formatPrice(price: number): string {
  return dollars.format(price / 100);
}
