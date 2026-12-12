import { countryByCode, isKnownCountryCode, type Country } from "@/data/countries";

export const COUNTRY_COOKIE = "om-country";
export const AGE_COOKIE = "om-age-verified";
export const COUNTRY_HEADER = "x-om-country";

const GEO_HEADERS = ["x-vercel-ip-country", "cf-ipcountry", "x-country-code"] as const;

export function normalizeCountryCode(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const value = raw.trim().toUpperCase();
  if (!value || value === "XX" || value === "T1") return null;
  if (value === "UK") return "GB";
  return isKnownCountryCode(value) ? value : null;
}

/** Resolve country from an explicit cookie value first, then CDN geo headers. */
export function resolveCountryCode(input: {
  cookie?: string | null;
  headers?: Headers | Record<string, string | null | undefined>;
}): { code: string; source: "cookie" | "geo" | "fallback"; country: Country } {
  const fromCookie = normalizeCountryCode(input.cookie);
  if (fromCookie) return { code: fromCookie, source: "cookie", country: countryByCode(fromCookie) };

  if (input.headers) {
    for (const name of GEO_HEADERS) {
      const raw =
        input.headers instanceof Headers ? input.headers.get(name) : input.headers[name];
      const code = normalizeCountryCode(raw);
      if (code) return { code, source: "geo", country: countryByCode(code) };
    }
  }
  return { code: "WW", source: "fallback", country: countryByCode("WW") };
}
