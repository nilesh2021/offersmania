import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { countryByCode } from "@/data/countries";
import { offers } from "@/data/offers";
import { COUNTRY_COOKIE, normalizeCountryCode } from "@/lib/geo";

type Props = { params: Promise<{ slug: string }> };

export default async function GoPage({ params }: Props) {
  const { slug } = await params;
  const cookieStore = await cookies();
  const country = countryByCode(normalizeCountryCode(cookieStore.get(COUNTRY_COOKIE)?.value) ?? "WW");
  const url = country.affiliateOverrides?.[slug] ?? offers[slug as keyof typeof offers];

  if (!url) redirect("/");
  redirect(url);
}
