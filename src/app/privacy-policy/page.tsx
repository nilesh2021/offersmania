import type { Metadata } from "next";

import LegalLayout from "@/components/ui/LegalLayout";

export const metadata: Metadata = {
  title: "Privacy Policy — OffersMania",
  description: "How OffersMania, an 18+ adult dating comparison site, collects, uses, and protects information, including country-detection cookies.",
};

export default function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy Policy">
      <p>
        OffersMania (&ldquo;we&rdquo;, &ldquo;us&rdquo;) operates offersmania.net, an 18+ adult dating comparison site.
        This page explains what information may be collected when you use the site and how it is used.
      </p>
      <h2>Information we collect</h2>
      <p>
        We may collect usage data such as pages viewed, device type, and approximate location through standard web
        analytics. If you contact us, we receive the details you send (name, email, and message). We do not operate
        dating profiles and do not collect dating-account credentials.
      </p>
      <h2>Country cookie (legacy)</h2>
      <p>
        Our edge proxy may still set an <strong>om-country</strong> cookie from CDN geo headers. The homepage no longer
        personalizes rankings from that cookie—use country landing pages or the header links instead. You can clear the
        cookie in your browser at any time.
      </p>
      <h2>Age-confirmation cookie</h2>
      <p>
        We use a cookie named <strong>om-age-verified</strong> to remember that you confirmed you are 18 or older, so
        the age gate does not repeat on every page. It stores a confirmation flag only.
      </p>
      <h2>Cookies and analytics</h2>
      <p>
        The site may use cookies or similar technologies to understand traffic and improve content. You can control
        cookies in your browser settings; blocking cookies means the age gate and country choice will reappear or reset.
      </p>
      <h2>Affiliate links</h2>
      <p>
        Outbound links go through <code>/go</code> and append CrakRevenue sub-parameters (country, placement, and
        aff_sub2=offersmania). Partners may see that you arrived from OffersMania. We do not sell your personal
        information.
      </p>
      <h2>Contact</h2>
      <p>For privacy questions, email hello@offersmania.com.</p>
    </LegalLayout>
  );
}
