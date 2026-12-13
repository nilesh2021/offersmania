import type { Metadata } from "next";

import LegalLayout from "@/components/ui/LegalLayout";

export const metadata: Metadata = {
  title: "Disclaimer — Adult Dating & Affiliate Disclosure",
  description: "Important disclaimers for OffersMania adult dating rankings and affiliate links. 18+ only.",
};

export default function Disclaimer() {
  return (
    <LegalLayout title="Disclaimer">
      <p>
        OffersMania publishes comparisons of adult dating sites for adults 18 and older. Content is independent
        editorial opinion unless stated otherwise.
      </p>
      <h2>Adults only</h2>
      <p>
        This site contains adult-oriented content and links to adult dating platforms. It is intended for adults only.
        If you are under 18, or adult dating content is unlawful where you live, please leave.
      </p>
      <h2>Not professional advice</h2>
      <p>
        Nothing on this site is legal, financial, medical, or relationship advice. Dating choices carry personal risk.
        Use partner platforms responsibly, protect your privacy, never send money, and follow their safety tools —
        blocking, reporting, and meeting in public if you meet offline.
      </p>
      <h2>Third-party products</h2>
      <p>
        We do not operate the dating platforms we review and do not host profiles or messages. Features, pricing,
        country availability, and member activity can change without notice. &ldquo;Free to join&rdquo; means
        registration and browsing are typically free; messaging and visibility upgrades are commonly paid. Confirm
        details on the official site before you buy or subscribe.
      </p>
      <h2>Affiliate relationships</h2>
      <p>
        Outbound links route through <code>/go</code> on OffersMania so we can append CrakRevenue sub-IDs (for example
        aff_sub2=offersmania, aff_sub3 country, aff_sub4 placement). We may earn a commission if you register on the
        advertiser after clicking. That does not change the price you pay on their site.
      </p>
      <h2>Homepage vs country pages</h2>
      <p>
        The homepage shows the same worldwide shortlist for every visitor. Country URLs use different copy and tracking
        country parameters but link to the same small catalog of affiliate offers unless noted (for example
        Germany-only Fremdgehen69).
      </p>
    </LegalLayout>
  );
}
