import Script from "next/script";

import DatingPageLayout from "@/components/dating/DatingPageLayout";
import NicheOfferSection from "@/components/dating/NicheOfferSection";
import { breadcrumbSchema, offerItemListSchema } from "@/lib/schema";
import type { Country } from "@/data/countries";
import { COUNTRIES, WORLDWIDE } from "@/data/countries";
import { getManfinderOffer, offersForCountryConfig } from "@/data/offers";

export default function CountryPage({ country }: { country: Country }) {
  const offers = offersForCountryConfig(country.offerSlugs, country.trackingCountry);
  const manfinder = getManfinderOffer();
  const otherCountries = COUNTRIES.filter((c) => c.code !== country.code).slice(0, 3);

  const label = `Best Adult Dating Sites in ${country.name.replace(/^the /, "")}`;
  return (
    <>
      <Script
        id={`country-itemlist-${country.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(offerItemListSchema(offers, country.path, label)) }}
      />
      <Script
        id={`country-breadcrumb-${country.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Best Adult Dating Sites", path: "/" },
              { name: label, path: country.path },
            ]),
          ),
        }}
      />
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
        subtitle={`Independent affiliate picks with ${country.trackingCountry} tracking — free to join, discreet chat, adults only.`}
        intro={country.intro}
        offers={offers}
        trackingCountry={country.trackingCountry}
        faqs={[...country.faqs, ...WORLDWIDE.faqs.slice(1, 2)]}
        guides={[
          { href: "/", title: "Worldwide rankings" },
          { href: "/casual-dating-sites", title: "Casual" },
          { href: "/local-dating-sites", title: "Local" },
          ...otherCountries.map((c) => ({ href: c.path, title: c.name.replace(/^the /, "") })),
        ]}
        faqId={`country-${country.slug}-faq`}
        heroImage={country.image}
      />
      {manfinder && (
        <NicheOfferSection
          offer={manfinder}
          trackingCountry={country.trackingCountry}
          title="ManFinder — men seeking men"
          body="ManFinder is a separate niche offer in our catalog. It is not limited to one country; we show it here so visitors who want men-to-men chat see it without mixing it into the general trio above."
          badge="Niche · ManFinder"
        />
      )}
    </>
  );
}