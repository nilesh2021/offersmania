import DatingPageLayout from "@/components/dating/DatingPageLayout";
import { offersBySlugs } from "@/data/datingOffers";
import { buildDatingMetadata } from "@/lib/datingSeo";

export const metadata = buildDatingMetadata("/senior-dating-sites");

const offers = offersBySlugs(["cheekycrush", "naughtycharm", "realsexclub", "dirtydating", "fuckfinder"]);

export default function SeniorDatingSitesPage() {
  return (
    <DatingPageLayout
      eyebrow="50+ · discreet"
      title={
        <>
          Companionship with{" "}
          <span className="bg-gradient-to-r from-amber-200 to-rose-300 bg-clip-text text-transparent">
            an edge
          </span>
        </>
      }
      subtitle="Dating rooms for older adults — friendship, chemistry, and private chat without the noise."
      intro="Senior dating sites for adults 50+ who want companionship or chemistry — compare discreet platforms ranked for experienced singles."
      primarySlug="cheekycrush"
      offers={offers}
      faqs={[
        {
          question: "Are these sites for seniors?",
          answer:
            "These general platforms attract adults of all ages, including 50+ members looking for companionship or chemistry. Start with CheekyCrush and set your preferred age range after joining.",
        },
        {
          question: "Is it safe?",
          answer:
            "Use privacy controls, never send money, and report suspicious profiles. Meet in public if you go offline.",
        },
        {
          question: "Can I join for free?",
          answer:
            "Registration is typically free. Messaging extras may sit behind a premium plan.",
        },
      ]}
      guides={[
        { href: "/", title: "All rankings" },
        { href: "/mature-dating-sites", title: "Mature" },
        { href: "/casual-dating-sites", title: "Casual" },
      ]}
      faqId="senior-dating-faq"
    />
  );
}
