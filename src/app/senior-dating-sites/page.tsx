import DatingPageLayout from "@/components/dating/DatingPageLayout";
import { offersByIds } from "@/data/offers";
import { buildDatingMetadata } from "@/lib/datingSeo";

export const metadata = buildDatingMetadata("/senior-dating-sites");

const offers = offersByIds(["singleflirt", "realsexclub", "fuckfinder"]);
const trackingCountry = "worldwide" as const;

export default function SeniorDatingSitesPage() {
  return (
    <DatingPageLayout
      eyebrow="Senior · 18+"
      title={
        <>
          Dating guides for{" "}
          <span className="bg-gradient-to-r from-rose-400 to-[#f3c9a8] bg-clip-text text-transparent">
            adults 50+
          </span>
        </>
      }
      subtitle="Honest disclaimer: these are the same adult affiliate offers—not senior-exclusive networks."
      intro="Searchers land here looking for senior-friendly language. We point to general platforms and urge caution with photos, money requests, and offline meets."
      offers={offers}
      trackingCountry={trackingCountry}
      faqs={[
        {
          question: "Is there a senior-only database?",
          answer: "Not in our catalog. You rely on the advertiser’s age filters and your own screening.",
        },
        {
          question: "Safety tips?",
          answer: "Never wire money, keep first meets public, and report suspicious accounts on the host platform.",
        },
        {
          question: "Why affiliate links?",
          answer: "We earn when you click /go and sign up. That funds the site but does not vet members.",
        },
      ]}
      guides={[
        { href: "/mature-dating-sites", title: "Mature" },
        { href: "/", title: "Homepage" },
        { href: "/christian-dating-sites", title: "Christian" },
      ]}
      faqId="senior-dating-faq"
    />
  );
}