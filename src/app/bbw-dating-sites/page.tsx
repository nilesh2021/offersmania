import DatingPageLayout from "@/components/dating/DatingPageLayout";
import { getWorldwideMainOffers } from "@/data/offers";
import { buildDatingMetadata } from "@/lib/datingSeo";

export const metadata = buildDatingMetadata("/bbw-dating-sites");

const offers = getWorldwideMainOffers();
const trackingCountry = "worldwide" as const;

export default function BbwDatingSitesPage() {
  return (
    <DatingPageLayout
      eyebrow="BBW · 18+"
      title={
        <>
          Body-positive search,{" "}
          <span className="bg-gradient-to-r from-rose-400 to-[#f3c9a8] bg-clip-text text-transparent">
            general offers
          </span>
        </>
      }
      subtitle="We do not promise BBW-only databases—these are broad adult sites where you present yourself honestly."
      intro="This guide answers BBW dating queries with the same three affiliate platforms. Use photos and bios that reflect who you are; block anyone rude."
      offers={offers}
      trackingCountry={trackingCountry}
      faqs={[
        {
          question: "Are these plus-size exclusive?",
          answer: "No. They are general CrakRevenue SOI offers listed site-wide.",
        },
        {
          question: "How do I avoid fetish trolls?",
          answer: "Use in-app block/report tools and do not share personal contact info too early.",
        },
        {
          question: "Can I stay anonymous at first?",
          answer: "Most advertisers let you browse before uploading photos—check their privacy settings.",
        },
      ]}
      guides={[
        { href: "/", title: "Homepage" },
        { href: "/casual-dating-sites", title: "Casual" },
        { href: "/local-dating-sites", title: "Local" },
      ]}
      faqId="bbw-dating-faq"
    />
  );
}