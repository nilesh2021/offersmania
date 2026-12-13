import DatingPageLayout from "@/components/dating/DatingPageLayout";
import { offersByIds } from "@/data/offers";
import { buildDatingMetadata } from "@/lib/datingSeo";

export const metadata = buildDatingMetadata("/serious-relationship-dating-sites");

const offers = offersByIds(["singleflirt", "fuckfinder", "realsexclub"]);
const trackingCountry = "worldwide" as const;

export default function SeriousRelationshipDatingSitesPage() {
  return (
    <DatingPageLayout
      eyebrow="Serious · 18+"
      title={
        <>
          Long-term intent on{" "}
          <span className="bg-gradient-to-r from-rose-400 to-[#f3c9a8] bg-clip-text text-transparent">
            casual brands
          </span>
        </>
      }
      subtitle="Relationship-minded adults sometimes use general adult sites—be clear in chat about what you want."
      intro="Our serious relationship page does not unlock different products. It reorders SingleFlirt first because chat-heavy flows suit slower getting-to-know-you messages."
      offers={offers}
      trackingCountry={trackingCountry}
      primarySlug="singleflirt"
      faqs={[
        {
          question: "Will I only meet marriage-minded people?",
          answer: "Unlikely. These are casual adult offers—state your intent early and walk away if goals misalign.",
        },
        {
          question: "Better than mainstream apps?",
          answer: "Different tradeoffs. You skip our site entirely if you prefer mainstream relationship apps.",
        },
        {
          question: "How does tracking work?",
          answer: "Buttons use /go with aff_sub4 showing which page and placement you clicked.",
        },
      ]}
      guides={[
        { href: "/christian-dating-sites", title: "Christian" },
        { href: "/", title: "Homepage" },
        { href: "/casual-dating-sites", title: "Casual" },
      ]}
      faqId="serious-dating-faq"
    />
  );
}