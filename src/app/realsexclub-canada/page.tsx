import DatingPageLayout from "@/components/dating/DatingPageLayout";
import { offersByIds } from "@/data/offers";
import { buildDatingMetadata } from "@/lib/datingSeo";

export const metadata = buildDatingMetadata("/realsexclub-canada");

const offers = offersByIds(["realsexclub"]);
const trackingCountry = "canada" as const;

export default function RealSexClubCanadaPage() {
  return (
    <DatingPageLayout
      eyebrow="Canada · RealSexClub"
      title={
        <>
          RealSexClub for{" "}
          <span className="bg-gradient-to-r from-rose-400 to-[#f3c9a8] bg-clip-text text-transparent">
            Canadian members
          </span>
        </>
      }
      subtitle="One affiliate offer, Canada tracking on the outbound link—same platform as our other RealSexClub buttons."
      intro="This page exists for people searching RealSexClub plus Canada. We link through /go/realsexclub with country=canada so your dashboard shows the source."
      offers={offers}
      trackingCountry={trackingCountry}
      faqs={[
        {
          question: "Is this a separate Canadian product?",
          answer: "No. It is the same RealSexClub offer with Canada in the aff_sub3 parameter.",
        },
        {
          question: "Can I use the main Canada ranking instead?",
          answer: "Yes — /best-dating-sites-canada lists all three general offers with Canadian copy.",
        },
        {
          question: "Is signup free?",
          answer: "Registration is typically free on the advertiser site; upgrades are optional.",
        },
      ]}
      guides={[
        { href: "/best-dating-sites-canada", title: "Canada ranking" },
        { href: "/", title: "Homepage" },
        { href: "/casual-dating-sites", title: "Casual" },
      ]}
      faqId="realsexclub-canada-faq"
    />
  );
}