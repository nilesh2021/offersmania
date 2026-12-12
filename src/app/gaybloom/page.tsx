import DatingPageLayout from "@/components/dating/DatingPageLayout";
import { offersBySlugs } from "@/data/datingOffers";
import { buildDatingMetadata } from "@/lib/datingSeo";

export const metadata = buildDatingMetadata("/gaybloom");

const offers = offersBySlugs(["realsexclub", "cheekycrush", "naughtycharm", "dirtydating", "fuckfinder"]);

export default function GaybloomPage() {
  return (
    <DatingPageLayout
      eyebrow="LGBTQ+ · for men"
      title={
        <>
          Meet men who{" "}
          <span className="bg-gradient-to-r from-violet-300 via-rose-300 to-[#f3c9a8] bg-clip-text text-transparent">
            actually get it
          </span>
        </>
      }
      subtitle="The same five general adult platforms ranked site-wide — chat, dates, and chemistry. State who you are looking for in your profile and filter after you join."
      intro="LGBTQ+ dating for men on general adult platforms with large member pools — compare the five ranked here, join free, and be upfront about who you want to meet."
      offers={offers}
      faqs={[
        {
          question: "Which site is best for LGBTQ+ men?",
          answer:
            "Start with RealSexClub for direct intent or CheekyCrush for chat-first flirting. All five platforms ranked here accept LGBTQ+ members — set your preferences in your profile after joining.",
        },
        {
          question: "Is it free to join?",
          answer:
            "Most users can register and explore basic features for free. Premium options may unlock extra messaging and visibility.",
        },
        {
          question: "Can I use this on my phone?",
          answer:
            "Yes. Both platforms work in mobile browsers for on-the-go chat and browsing.",
        },
      ]}
      guides={[
        { href: "/", title: "All rankings" },
        { href: "/casual-dating-sites", title: "Casual" },
        { href: "/local-dating-sites", title: "Local" },
      ]}
      faqId="gaybloom-faq"
    />
  );
}
