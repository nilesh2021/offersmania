import Image from "next/image";
import Script from "next/script";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

import DatingFaq from "@/components/dating/DatingFaq";
import DatingHero from "@/components/dating/DatingHero";
import NicheOfferSection from "@/components/dating/NicheOfferSection";
import OfferComparisonTable from "@/components/dating/OfferComparisonTable";
import OfferRankCard from "@/components/dating/OfferRankCard";
import Container from "@/components/ui/Container";
import { COUNTRIES, WORLDWIDE } from "@/data/countries";
import {
  getFremdgehen69Offer,
  getManfinderOffer,
  getWorldwideMainOffers,
} from "@/data/offers";
import { buildDatingMetadata } from "@/lib/datingSeo";
import { goHref } from "@/lib/goHref";
import { offerItemListSchema } from "@/lib/schema";

export const metadata = buildDatingMetadata("/");

const guideLinks = [
  { href: "/casual-dating-sites", title: "Casual" },
  { href: "/local-dating-sites", title: "Local" },
  { href: "/mature-dating-sites", title: "Mature" },
  { href: "/gaybloom", title: "LGBTQ+" },
  { href: "/tinder-alternatives", title: "Alternatives" },
];

const trackingCountry = "worldwide" as const;

export default function HomePage() {
  const offers = getWorldwideMainOffers();
  const top = offers[0];
  const manfinder = getManfinderOffer();
  const fremd = getFremdgehen69Offer();

  return (
    <div>
      <Script
        id="home-itemlist-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(offerItemListSchema(offers, "/", "Best Adult Dating Sites — OffersMania")),
        }}
      />
      <DatingHero
        eyebrow="Worldwide · Adult connections · 18+"
        title={
          <>
            Compare a short list of{" "}
            <span className="bg-gradient-to-r from-rose-400 via-[#f3c9a8] to-amber-200 bg-clip-text text-transparent">
              adult dating offers
            </span>
          </>
        }
        subtitle="This homepage does not change based on your location. Everyone sees the same three general platforms, plus niche blocks for ManFinder and Germany-only Fremdgehen69."
        primary={{
          href: top ? goHref(top.slug, trackingCountry, "hero") : "/#rankings",
          label: top ? `Join ${top.name} free` : "See shortlist",
        }}
        secondary={{ href: "#rankings", label: "See the shortlist" }}
      />

      <section className="px-4 pb-2 pt-2">
        <Container size="md">
          <p className="mx-auto max-w-2xl text-center text-sm leading-relaxed text-slate-400 md:text-base">
            {WORLDWIDE.intro}
          </p>
        </Container>
      </section>

      <section id="rankings" className="scroll-mt-4 px-4 py-6 md:py-8">
        <Container size="md">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#f3c9a8]">
            Worldwide · 18+
          </p>
          <h2 className="font-display mt-2 text-center text-2xl font-bold text-white md:text-4xl">
            General adult dating offers
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-sm text-slate-400">
            {WORLDWIDE.rankingNote}
          </p>
          <p className="mx-auto mt-2 max-w-lg text-center text-xs text-slate-500">
            Some links are affiliate links; we may earn a commission at no extra cost to you.
          </p>
          <div className="mt-6 space-y-3">
            {offers.map((offer, i) => (
              <OfferRankCard
                key={offer.slug}
                offer={offer}
                featured={i === 0}
                trackingCountry={trackingCountry}
                placement="card"
                badgeLabel={i === 0 ? "Top pick" : "Also worth trying"}
              />
            ))}
          </div>
        </Container>
      </section>

      <OfferComparisonTable offers={offers} trackingCountry={trackingCountry} />

      {manfinder && (
        <NicheOfferSection
          offer={manfinder}
          trackingCountry={trackingCountry}
          title="ManFinder — men seeking men"
          body="ManFinder is our niche CrakRevenue offer for men who want to meet other men. It is not part of the three-card general list above, but it is available worldwide through the same tracking system."
          badge="Niche · worldwide"
        />
      )}

      {fremd && (
        <NicheOfferSection
          offer={fremd}
          trackingCountry="germany"
          title="Fremdgehen69 — Germany only"
          body="Fremdgehen69 is limited to Germany in our catalog. Visitors outside Germany should use the general offers above; German readers can also open our dedicated Germany ranking."
          badge="Germany only"
          secondaryHref="/best-dating-sites-germany"
          secondaryLabel="Germany ranking"
        />
      )}

      <section className="px-4 py-8 md:py-10">
        <Container>
          <div className="mx-auto flex max-w-2xl items-start gap-3 rounded-xl border border-white/12 bg-white/[0.04] p-5">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#f3c9a8]" aria-hidden />
            <div>
              <h2 className="font-display text-lg font-semibold text-white">How we pick what to show</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                OffersMania is a comparison site, not a dating service. We keep the catalog small, write fresh copy per
                page, and send clicks through /go so CrakRevenue sub-IDs show which page and button you used. We do not
                claim to have mystery-shopped every profile—use judgment, meet safely, and never send money to strangers.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="px-4 py-4">
        <Container size="md">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#f3c9a8]">Browse by country</p>
          <h2 className="font-display mt-2 text-center text-2xl font-bold text-white">Country landing pages</h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-sm text-slate-400">
            Geo-focused copy and tracking slugs live on these URLs—useful for SEO, even though the homepage stays static.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {COUNTRIES.map((c) => (
              <Link
                key={c.code}
                href={c.path}
                className="group overflow-hidden rounded-xl border border-white/12 bg-white/[0.05] transition hover:border-rose-400/40 hover:bg-white/[0.08]"
              >
                <span className="relative block h-32 overflow-hidden">
                  <Image
                    src={c.image.src}
                    alt={c.image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute bottom-2 left-3 rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#f3c9a8] backdrop-blur-sm">
                    {c.code}
                  </span>
                </span>
                <span className="block p-4">
                  <span className="font-display block text-lg font-semibold text-white">
                    Adult dating in {c.name.replace(/^the /, "")}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-slate-400">
                    {c.cities.slice(0, 3).join(" · ")}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <DatingFaq items={WORLDWIDE.faqs} id="home-dating-faq" />

      <section className="px-4 pb-10">
        <Container>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#f3c9a8]">More guides</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {guideLinks.map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-rose-400/40 hover:text-white"
              >
                {guide.title}
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}