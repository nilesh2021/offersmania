import { cookies, headers } from "next/headers";

import { countryByCode, WORLDWIDE, type Country } from "@/data/countries";
import { COUNTRY_COOKIE, COUNTRY_HEADER, normalizeCountryCode } from "@/lib/geo";

/** Active country for the current request: proxy header, then cookie, then worldwide. */
export async function getActiveCountry(): Promise<Country> {
  const [headerStore, cookieStore] = await Promise.all([headers(), cookies()]);
  const fromProxy = normalizeCountryCode(headerStore.get(COUNTRY_HEADER));
  if (fromProxy) return countryByCode(fromProxy);
  const fromCookie = normalizeCountryCode(cookieStore.get(COUNTRY_COOKIE)?.value);
  if (fromCookie) return countryByCode(fromCookie);
  return WORLDWIDE;
}

export async function getCountryCookieValue(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(COUNTRY_COOKIE)?.value;
}
