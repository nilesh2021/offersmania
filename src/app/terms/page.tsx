import type { Metadata } from "next";

import LegalLayout from "@/components/ui/LegalLayout";

export const metadata: Metadata = {
  title: "Terms of Use — 18+ Adult Dating Comparisons",
  description: "Terms that govern use of OffersMania, an 18+ adult dating comparison site.",
};

export default function Terms() {
  return (
    <LegalLayout title="Terms of Use">
      <p>By using OffersMania you agree to these terms. If you do not agree, please do not use the site.</p>
      <h2>Adults only (18+)</h2>
      <p>
        OffersMania compares adult dating platforms and contains adult-oriented content. You must be 18 years or older
        (or the age of majority where you live, if higher) to use this site. By entering, you confirm you meet that
        requirement. We use an age-confirmation gate and may use cookies to remember your confirmation.
      </p>
      <h2>Comparison site, not a dating service</h2>
      <p>
        OffersMania publishes editorial rankings and links to third-party dating platforms. We do not operate those
        platforms, host member profiles, or provide messaging or matching. Accounts, subscriptions, and safety tools
        on partner sites are governed by those sites&apos; own terms.
      </p>
      <h2>Editorial content</h2>
      <p>
        Reviews and rankings are for general information. They are not a guarantee of results, safety, member activity,
        or product performance. Always verify current pricing, availability in your country, and policies on the
        provider&apos;s own site before you join or pay.
      </p>
      <h2>Affiliate disclosure</h2>
      <p>
        We may earn a commission if you sign up through certain links, at no extra cost to you. Rankings remain
        editorial. See our Disclaimer for details.
      </p>
      <h2>Country availability</h2>
      <p>
        Country rankings reflect platforms we believe accept members from that country at publication time. Availability,
        language, and features change without notice. Your detected country (from CDN headers or a cookie you can
        override with the country switcher) personalizes rankings and does not restrict which public pages you can view.
      </p>
      <h2>Acceptable use</h2>
      <p>
        Do not scrape the site in a way that harms service, impersonate OffersMania, or use content in a misleading
        commercial context without permission. Do not use this site if adult dating content is unlawful where you live.
      </p>
      <h2>Limitation of liability</h2>
      <p>
        The site is provided as-is. We are not liable for decisions you make based on comparisons, interactions on
        third-party platforms, or products you visit from here. Never send money to someone you meet online, and meet
        in a public place if you meet offline.
      </p>
    </LegalLayout>
  );
}
