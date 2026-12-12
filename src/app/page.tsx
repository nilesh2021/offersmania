import Image from "next/image";
import Link from "next/link";
import { EyeOff, MessageCircle, Smartphone, Sparkles } from "lucide-react";

import DatingFaq from "@/components/dating/DatingFaq";
import DatingHero from "@/components/dating/DatingHero";
import OfferRankCard from "@/components/dating/OfferRankCard";
import Container from "@/components/ui/Container";
import { COUNTRIES, WORLDWIDE } from "@/data/countries";
import { offersForCountry } from "@/data/datingOffers";
import { buildDatingMetadata } from "@/lib/datingSeo";
import { getActiveCountry } from "@/lib/serverCountry";

export const metadata = buildDatingMetadata("/");

const reasons = [
  { icon: EyeOff, title: "Discreet by design", text: "Private profiles, quiet sign-up, and no need to explain yourself." },
  { icon: Sparkles, title: "People who want the same", text: "Adult intent up front — chemistry without the endless interview." },
  { icon: MessageCircle, title: "Chat tonight", text: "Active members, fast replies, and conversations that actually start." },
  { icon: Smartphone, title: "On your phone", text: "Join in minutes from mobile. No app-store theatre required." },
];

const guideLinks = [
  { href: "/casual-dating-sites", title: "Casual" },
  { href: "/local-dating-sites", title: "Local" },
  { href: "/mature-dating-sites", title: "Mature" },
  { href: "/gaybloom", title: "LGBTQ+" },
  { href: "/tinder-alternatives", title: "Alternatives" },
];

export default async function HomePage() {
  const country = await getActiveCountry();
  const offers = offersForCountry(country);
  const top = offers[0];
  const isWorldwide = country.code === "WW";
  const locationLabel = isWorldwide ? "Worldwide" : country.name.replace(/^the /, "");
  const primaryExternalHref = top ? country.affiliateOverrides?.[top.slug] : undefined;
  const faqs = isWorldwide ? WORLDWIDE.faqs : [...country.faqs, ...WORLDWIDE.faqs.slice(1, 2)];

  return (
    <div>
      <DatingHero
        eyebrow={isWorldwide ? "Adult connections · discreet · 18+" : `${locationLabel} · Adult connections · 18+`}
        title={
          <>
            Find someone{isWorldwide ? "" : ` in ${locationLabel}`} who wants{" "}
            <span className="bg-gradient-to-r from-rose-400 via-[#f3c9a8] to-amber-200 bg-clip-text text-transparent">
              the same thing tonight
            </span>
          </>
        }
        subtitle={
          isWorldwide
            ? "Private adult connections — chemistry, chat, and no performance. Ranked for worldwide members. Free to join, 18+ only."
            : `Private adult connections ranked for ${locationLabel} — chemistry, chat, and no performance. Free to join, 18+ only. Switch country anytime in the header.`
        }
        primary={{
          href: primaryExternalHref ?? `/go/${top.slug}`,
          label: `Join ${top.name} free`,
          external: Boolean(primaryExternalHref),
        }}
        secondary={{ href: "#rankings", label: "See tonight's rankings" }}
      />

      <section className="px-4 pb-2 pt-2">
        <Container size="md">
          <p className="mx-auto max-w-2xl text-center text-sm leading-relaxed text-slate-400 md:text-base">
            {country.intro}
          </p>
          {!isWorldwide && country.cities.length > 0 && (
            <p className="mt-3 text-center text-xs text-slate-500">
              Popular in {country.cities.join(", ")} ·{" "}
              <Link href={country.path} className="text-[#f3c9a8] underline-offset-2 hover:underline">
                See the full {locationLabel} ranking
              </Link>
            </p>
          )}
        </Container>
      </section>

      <section id="rankings" className="scroll-mt-4 px-4 py-6 md:py-8">
        <Container size="md">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#f3c9a8]" data-testid="active-country-label">
            {locationLabel} · 18+
          </p>
          <h2 className="font-display mt-2 text-center text-2xl font-bold text-white md:text-4xl">
            {isWorldwide ? "Five rooms. Pick your energy." : `Top adult dating sites in ${locationLabel}`}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-sm text-slate-400">{country.rankingNote}</p>
          <div className="mt-6 space-y-3">
            {offers.map((offer, i) => (
              <OfferRankCard
                key={offer.slug}
                offer={{ ...offer, rank: i + 1 }}
                featured={i === 0}
                href={i === 0 && primaryExternalHref ? primaryExternalHref : undefined}
                external={Boolean(i === 0 && primaryExternalHref)}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="px-4 py-8 md:py-10">
        <Container>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <div key={reason.title} className="rounded-xl border border-white/12 bg-white/[0.05] p-4 backdrop-blur-xl">
                  <Icon className="h-4 w-4 text-[#f3c9a8]" strokeWidth={1.5} />
                  <h3 className="mt-2 font-display text-base font-semibold text-white">{reason.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{reason.text}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="px-4 py-4">
        <Container size="md">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#f3c9a8]">Browse by country</p>
          <h2 className="font-display mt-2 text-center text-2xl font-bold text-white">Adult dating by country</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {COUNTRIES.map((c) => (
              <Link
                key={c.code}
                href={c.path}
                className="group overflow-hidden rounded-xl border border-white/12 bg-white/[0.05] transition hover:border-rose-400/40 hover:bg-white/[0.08]"
              >
                <span className="relative block h-32 overflow-hidden">
                  <Image src={c.image.src} alt={c.image.alt} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition duration-300 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute bottom-2 left-3 rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#f3c9a8] backdrop-blur-sm">{c.code}</span>
                </span>
                <span className="block p-4">
                  <span className="font-display block text-lg font-semibold text-white">
                    Dating sites in {c.name.replace(/^the /, "")}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-slate-400">
                    {c.cities.slice(0, 3).join(" · ")}
                  </span>
                </span>
              </Link>
            ))}
            <Link href="/local-dating-sites" className="group overflow-hidden rounded-xl border border-white/12 bg-white/[0.05] transition hover:border-rose-400/40 hover:bg-white/[0.08]">
              <span className="relative block h-32 overflow-hidden">
                <Image src={WORLDWIDE.image.src} alt={WORLDWIDE.image.alt} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition duration-300 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute bottom-2 left-3 rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#f3c9a8] backdrop-blur-sm">Near you</span>
              </span>
              <span className="block p-4">
                <span className="font-display block text-lg font-semibold text-white">Local dating sites</span>
                <span className="mt-1 block text-xs leading-relaxed text-slate-400">Location-first matches wherever you are</span>
              </span>
            </Link>
          </div>
        </Container>
      </section>

      <DatingFaq items={faqs} id="home-dating-faq" />

      <section className="px-4 pb-10">
        <Container>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#f3c9a8]">More rooms</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {guideLinks.map((guide) => (
              <Link key={guide.href} href={guide.href} className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-rose-400/40 hover:text-white">
                {guide.title}
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
