import DatingPageLayout from "@/components/dating/DatingPageLayout";
import { offersByIds } from "@/data/offers";
import { buildDatingMetadata } from "@/lib/datingSeo";

export const metadata = buildDatingMetadata("/local-dating-sites");

const offers = offersByIds(["fuckfinder", "realsexclub", "singleflirt"]);
const trackingCountry = "worldwide" as const;

export default function LocalDatingSitesPage() {
  return (
    <DatingPageLayout
      eyebrow="Local · 18+"
      title={
        <>
          Location filters{" "}
          <span className="bg-gradient-to-r from-rose-400 to-[#f3c9a8] bg-clip-text text-transparent">
            after you join
          </span>
        </>
      }
      subtitle="FuckFinder is listed first because the brand stresses nearby matching—still a general adult offer, not a map we control."
      intro="Local dating on OffersMania means enabling distance or city filters inside the advertiser’s tools. We link out with worldwide tracking unless you use a country page."
      offers={offers}
      trackingCountry={trackingCountry}
      primarySlug="fuckfinder"
      faqs={[
        {
          question: "Do you verify who is near me?",
          answer: "No. We never see member locations—only the advertiser does after you create an account.",
        },
        {
          question: "Which offer should I try first?",
          answer: "Start with FuckFinder if proximity matters; otherwise compare all three from the homepage table.",
        },
        {
          question: "Are these hookup guarantees?",
          answer: "No guarantees. Stay safe, meet in public if you go offline, and never send money.",
        },
      ]}
      guides={[
        { href: "/", title: "Homepage" },
        { href: "/casual-dating-sites", title: "Casual" },
        { href: "/best-dating-sites-usa", title: "USA" },
      ]}
      faqId="local-dating-faq"
    />
  );
}