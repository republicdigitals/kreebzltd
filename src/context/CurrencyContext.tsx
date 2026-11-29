"use client";

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import { formatConvertedPrice, cleanPriceString, type Currency } from "@/lib/currency";

interface CurrencyContextValue {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  /** Converted display price when a numeric USD value exists; otherwise the original string. */
  displayPrice: (priceValue: number | null | undefined, fallback: string, listingCurrency?: string | null) => string;
}

const CurrencyContext = createContext<CurrencyContextValue>({
  currency: "USD",
  setCurrency: () => {},
  displayPrice: (_v, fallback) => fallback,
});

const KEY = "kreebz-currency";

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>("USD");

  useEffect(() => {
    try {
      const stored = localStorage.getItem(KEY);
      if (stored === "NGN" || stored === "USD") {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrating preference from localStorage is only possible client-side
        setCurrencyState(stored);
      }
    } catch {}
  }, []);

  const setCurrency = useCallback((c: Currency) => {
    setCurrencyState(c);
    try {
      localStorage.setItem(KEY, c);
    } catch {}
  }, []);

  const displayPrice = useCallback(
    (priceValue: number | null | undefined, fallback: string, listingCurrency?: string | null) => {
      if (priceValue != null && priceValue > 0) {
        const compact = formatConvertedPrice(priceValue, currency, listingCurrency);
        // Preserve qualifiers carried by the fallback string: billing periods
        // ("₦25,000,000 / year" must not collapse to a bare amount) and leading
        // qualifiers — "From $2m" is a starting price, not a fixed one.
        const period = fallback.match(/(\s*(?:\/\s*|per\s+|p\.?a\.?\s*$)(?:year|yr|annum|month|mo|week|night)?s?\.?)\s*$/i);
        const prefix = fallback.match(/^\s*(from|offers\s+(?:over|in excess of)|guide(?:\s+price)?|up\s+to)\s+/i);
        const head = prefix ? prefix[1].replace(/\s+/g, " ") + " " : "";
        const tail = period ? period[1].replace(/\s+/g, " ").replace(/\/(\S)/, "/$1") : "";
        return head + compact + tail;
      }
      return cleanPriceString(fallback);
    },
    [currency]
  );

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, displayPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
