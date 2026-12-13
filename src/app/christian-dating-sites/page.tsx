import DatingPageLayout from "@/components/dating/DatingPageLayout";
import { offersByIds } from "@/data/offers";
import { buildDatingMetadata } from "@/lib/datingSeo";

export const metadata = buildDatingMetadata("/christian-dating-sites");

const offers = offersByIds(["singleflirt", "realsexclub", "fuckfinder"]);
const trackingCountry = "worldwide" as const;

export default function ChristianDatingSitesPage() {
  return (
    <DatingPageLayout
      eyebrow="Christian · 18+"
      title={
        <>
          Faith keywords,{" "}
          <span className="bg-gradient-to-r from-rose-400 to-[#f3c9a8] bg-clip-text text-transparent">
            adult offers
          </span>
        </>
      }
      subtitle="These platforms are not Christian dating ministries—they are adult affiliate products with explicit intent."
      intro="If you need faith-first matching, this page is probably not the right tool. We list general adult sites here only because people search the topic."
      offers={offers}
      trackingCountry={trackingCountry}
      faqs={[
        {
          question: "Are these values-based Christian networks?",
          answer: "No. They are the same adult offers promoted across OffersMania.",
        },
        {
          question: "Why include this page?",
          answer: "SEO coverage with transparent copy beats pretending we operate a church singles club.",
        },
        {
          question: "Where is the homepage list?",
          answer: "Visit / for the static worldwide comparison table and /go tracking explainer.",
        },
      ]}
      guides={[
        { href: "/serious-relationship-dating-sites", title: "Serious" },
        { href: "/", title: "Homepage" },
        { href: "/mature-dating-sites", title: "Mature" },
      ]}
      faqId="christian-dating-faq"
    />
  );
}