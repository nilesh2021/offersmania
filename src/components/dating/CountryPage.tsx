import DatingPageLayout from "@/components/dating/DatingPageLayout";
import type { Country } from "@/data/countries";
import { COUNTRIES, WORLDWIDE } from "@/data/countries";
import { offersForCountry } from "@/data/datingOffers";

export default function CountryPage({ country }: { country: Country }) {
  const offers = offersForCountry(country);
  const top = offers[0];
  const primaryExternalHref = top ? country.affiliateOverrides?.[top.slug] : undefined;
  const otherCountries = COUNTRIES.filter((c) => c.code !== country.code).slice(0, 3);

  return (
    <DatingPageLayout
      eyebrow={`${country.name.replace(/^the /, "")} · 18+`}
      title={
        <>
          Adult dating for{" "}
          <span className="bg-gradient-to-r from-rose-400 to-[#f3c9a8] bg-clip-text text-transparent">
            {country.heroAccent}
          </span>
        </>
      }
      subtitle={`Discreet adult platforms with active members in ${country.name} — fast to join, built for chemistry, free to browse.`}
      intro={country.intro}
      offers={offers}
      primaryExternalHref={primaryExternalHref}
      faqs={[...country.faqs, ...WORLDWIDE.faqs.slice(2, 3)]}
      guides={[
        { href: "/", title: "Worldwide rankings" },
        { href: "/casual-dating-sites", title: "Casual" },
        { href: "/local-dating-sites", title: "Local" },
        ...otherCountries.map((c) => ({ href: c.path, title: c.name.replace(/^the /, "") })),
      ]}
      faqId={`country-${country.slug}-faq`}
      heroImage={country.image}
    />
  );
}
