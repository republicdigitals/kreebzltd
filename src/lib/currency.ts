// Display-only currency conversion. Rates are not live market data —
// the naira figure is a guide price. Admin-editable rate arrives with
// the site-content editing wave; until then update the constant here.
export const NGN_PER_USD = 1500;

export type Currency = "USD" | "NGN";

// Luxury compact notation: $4.8m, $215k, ₦7.2bn. Never cents, never long
// comma strings — that is how prime brokerages write prices.
function compact(symbol: string, value: number): string {
  if (value >= 1_000_000_000) return `${symbol}${trimDecimal(value / 1_000_000_000)}bn`;
  if (value >= 1_000_000) return `${symbol}${trimDecimal(value / 1_000_000)}m`;
  if (value >= 1_000) return `${symbol}${Math.round(value / 1_000)}k`;
  return `${symbol}${value.toLocaleString()}`;
}

function trimDecimal(n: number): string {
  return (Math.round(n * 10) / 10).toString();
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
      ? compact("₦", priceValue)
      : compact("$", Math.round(priceValue / NGN_PER_USD));
  }
  return currency === "NGN"
    ? compact("₦", Math.round(priceValue * NGN_PER_USD))
    : compact("$", priceValue);
}
