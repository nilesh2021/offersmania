import DatingPageLayout from "@/components/dating/DatingPageLayout";
import { getWorldwideMainOffers } from "@/data/offers";
import { buildDatingMetadata } from "@/lib/datingSeo";

export const metadata = buildDatingMetadata("/tinder-alternatives");

const offers = getWorldwideMainOffers();
const trackingCountry = "worldwide" as const;

export default function TinderAlternativesPage() {
  return (
    <DatingPageLayout
      eyebrow="Alternatives · 18+"
      title={
        <>
          Adult dating beyond{" "}
          <span className="bg-gradient-to-r from-rose-400 to-[#f3c9a8] bg-clip-text text-transparent">
            endless swiping
          </span>
        </>
      }
      subtitle="These affiliate offers are not Tinder clones—we list them when people search for swipe alternatives."
      intro="If you want direct adult signup instead of app-store games, try the three CrakRevenue offers below. Each opens in a new tab after our /go redirect."
      offers={offers}
      trackingCountry={trackingCountry}
      faqs={[
        {
          question: "Are these mobile apps?",
          answer: "Some advertisers ship apps; others are mobile web. Check on their site after signup.",
        },
        {
          question: "Will I still see swipes?",
          answer: "Interfaces change. Expect profiles and chat—not necessarily a card stack.",
        },
        {
          question: "Why only three names?",
          answer: "OffersMania keeps a tiny catalog on purpose so pages stay honest about what we earn from.",
        },
      ]}
      guides={[
        { href: "/", title: "Homepage" },
        { href: "/casual-dating-sites", title: "Casual" },
        { href: "/gaybloom", title: "LGBTQ+" },
      ]}
      faqId="tinder-alternatives-faq"
    />
  );
}