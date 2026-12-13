import DatingPageLayout from "@/components/dating/DatingPageLayout";
import { getWorldwideMainOffers } from "@/data/offers";
import { buildDatingMetadata } from "@/lib/datingSeo";

export const metadata = buildDatingMetadata("/casual-dating-sites");

const offers = getWorldwideMainOffers();
const trackingCountry = "worldwide" as const;

export default function CasualDatingSitesPage() {
  return (
    <DatingPageLayout
      eyebrow="Casual · 18+"
      title={
        <>
          Casual dating offers,{" "}
          <span className="bg-gradient-to-r from-rose-400 to-[#f3c9a8] bg-clip-text text-transparent">
            same small catalog
          </span>
        </>
      }
      subtitle="These are general adult platforms—not apps we run. Tap through to compare signup flows and chat tools."
      intro="Casual dating here means adults who want flirty chat without promising marriage. We link to FuckFinder, RealSexClub, and SingleFlirt through tracked /go URLs."
      offers={offers}
      trackingCountry={trackingCountry}
      faqs={[
        {
          question: "Are these casual-only products?",
          answer:
            "No. They are broad adult dating offers. People use them for casual chat; others look for repeat chemistry. Read profiles and ask directly.",
        },
        {
          question: "Is signup free?",
          answer: "The offers we promote typically allow free registration. Paid upgrades are optional on the advertiser side.",
        },
        {
          question: "How do I leave OffersMania?",
          answer: "Every button hits /go first so we can track the click, then you land on the advertiser’s site.",
        },
      ]}
      guides={[
        { href: "/", title: "Homepage" },
        { href: "/tinder-alternatives", title: "Tinder alternatives" },
        { href: "/local-dating-sites", title: "Local" },
      ]}
      faqId="casual-dating-faq"
    />
  );
}