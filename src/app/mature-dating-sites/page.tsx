import DatingPageLayout from "@/components/dating/DatingPageLayout";
import { offersByIds } from "@/data/offers";
import { buildDatingMetadata } from "@/lib/datingSeo";

export const metadata = buildDatingMetadata("/mature-dating-sites");

const offers = offersByIds(["singleflirt", "realsexclub", "fuckfinder"]);
const trackingCountry = "worldwide" as const;

export default function MatureDatingSitesPage() {
  return (
    <DatingPageLayout
      eyebrow="Mature · 18+"
      title={
        <>
          Adults 40+ on{" "}
          <span className="bg-gradient-to-r from-rose-400 to-[#f3c9a8] bg-clip-text text-transparent">
            general platforms
          </span>
        </>
      }
      subtitle="We do not list age-restricted products—only broad adult offers where you self-identify in your profile."
      intro="Mature dating keywords bring people here; the offers are the same affiliate brands as our homepage. Use filters and bio text to signal your pace."
      offers={offers}
      trackingCountry={trackingCountry}
      faqs={[
        {
          question: "Are these sites 40+ only?",
          answer: "No. Age gates are 18+. You may meet younger adults unless the advertiser offers age filters.",
        },
        {
          question: "Is SingleFlirt different for mature users?",
          answer: "Not specifically. It is a chat-forward general offer we put first on this guide for variety.",
        },
        {
          question: "Can I find companionship, not hookups?",
          answer: "Possible, but these are adult casual brands—be explicit about what you want in messages.",
        },
      ]}
      guides={[
        { href: "/senior-dating-sites", title: "Senior" },
        { href: "/", title: "Homepage" },
        { href: "/serious-relationship-dating-sites", title: "Serious" },
      ]}
      faqId="mature-dating-faq"
    />
  );
}