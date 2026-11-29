// Display-only currency conversion. Rates are not live market data —
// the naira figure is a guide price. Admin-editable rate arrives with
// the site-content editing wave; until then update the constant here.
export const NGN_PER_USD = 1500;

export type Currency = "USD" | "NGN";

// Luxury compact notation: $4.8m, $215k, ₦7.2bn — but only when the compact
// form is exact. A $3.85m ask renders as $3.85m; a price that does not divide
// cleanly (e.g. $4,853,000) falls back to the full comma string rather than
// misrepresenting the asking price. Never cents.
export function compactPrice(symbol: string, value: number): string {
  const exact = (n: number) => Math.abs(n - Math.round(n * 100) / 100) < 1e-9;
  const strip = (n: number) => (Math.round(n * 100) / 100).toString();
  if (value >= 1_000_000_000 && exact(value / 1_000_000_000)) return `${symbol}${strip(value / 1_000_000_000)}bn`;
  if (value >= 1_000_000 && exact(value / 1_000_000)) return `${symbol}${strip(value / 1_000_000)}m`;
  if (value >= 1_000 && value < 1_000_000 && value % 1000 === 0) return `${symbol}${value / 1000}k`;
  return `${symbol}${value.toLocaleString()}`;
}

// Strip trailing ".00" cents from stored display strings ("$4,800,000.00").
export function cleanPriceString(price: string): string {
  return price.replace(/\.00(?=\D*$)/, "");
}

export function formatConvertedPrice(
  priceValue: number,
  currency: Currency,
  listingCurrency?: string | null
): string {
  // priceValue is denominated in the listing's own currency — convert from
  // that basis. Listings with no explicit currency are treated as USD.
  const nativeIsNgn = (listingCurrency ?? "USD").toUpperCase().includes("NGN") || (listingCurrency ?? "").includes("₦");
  if (nativeIsNgn) {
    return currency === "NGN"
      ? compactPrice("₦", priceValue)
      : compactPrice("$", Math.round(priceValue / NGN_PER_USD));
  }
  return currency === "NGN"
    ? compactPrice("₦", Math.round(priceValue * NGN_PER_USD))
    : compactPrice("$", priceValue);
}
