import DatingPageLayout from "@/components/dating/DatingPageLayout";
import { offersByIds } from "@/data/offers";
import { buildDatingMetadata } from "@/lib/datingSeo";

export const metadata = buildDatingMetadata("/gaybloom");

const offers = offersByIds(["manfinder", "fuckfinder", "realsexclub", "singleflirt"]);
const trackingCountry = "worldwide" as const;

export default function GaybloomPage() {
  return (
    <DatingPageLayout
      eyebrow="LGBTQ+ · for men"
      title={
        <>
          Men seeking men?{" "}
          <span className="bg-gradient-to-r from-violet-300 via-rose-300 to-[#f3c9a8] bg-clip-text text-transparent">
            Start with ManFinder
          </span>
        </>
      }
      subtitle="ManFinder is the niche offer in our catalog; the other three are general adult platforms—state your intent in your profile."
      intro="We do not operate a gay-only network. ManFinder is promoted for men-to-men chat; the general offers below are adult sites where you filter and self-describe after signup."
      offers={offers}
      trackingCountry={trackingCountry}
      primarySlug="manfinder"
      faqs={[
        {
          question: "Is ManFinder only for gay men?",
          answer:
            "It is positioned for men seeking men in our affiliate catalog. Use the profile and search tools on that site to clarify what you want.",
        },
        {
          question: "Why list general sites too?",
          answer:
            "Some visitors already know those brands. We list them with honest copy—not as dedicated LGBTQ products.",
        },
        {
          question: "Is this page geo-targeted?",
          answer: "Tracking uses worldwide on /go unless you arrived from a country landing page with different copy.",
        },
      ]}
      guides={[
        { href: "/", title: "Homepage" },
        { href: "/casual-dating-sites", title: "Casual" },
        { href: "/best-dating-sites-uk", title: "UK" },
      ]}
      faqId="gaybloom-faq"
    />
  );
}