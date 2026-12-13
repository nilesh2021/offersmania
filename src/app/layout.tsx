import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";

import Script from "next/script";

import SiteChrome from "@/components/layout/SiteChrome";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { SITE_URL } from "@/lib/site";

import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Best Adult Dating Sites | OffersMania",
    template: "%s | OffersMania",
  },
  description:
    "Compare adult dating affiliate offers with free signup — discreet 18+ chat, static worldwide homepage, and country landing pages from OffersMania.",
  keywords: ["best adult dating sites", "adult dating sites", "free online dating", "online dating sites", "adult dating sites USA", "casual dating", "18+ dating"],
  robots: { index: true, follow: true },
  openGraph: {
    title: "OffersMania — Best Adult Dating Sites by Country",
    description: "Compare adult dating sites by country for discreet 18+ chat and casual connections. Free to join.",
    type: "website",
    siteName: "OffersMania",
  },
  other: { rating: "adult" },
};

const themeInitScript = `(function(){try{var t=localStorage.getItem("om-theme")||"dark";document.documentElement.setAttribute("data-theme",t);document.documentElement.style.colorScheme=t;}catch(e){document.documentElement.setAttribute("data-theme","dark");document.documentElement.style.colorScheme="dark";}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" data-scroll-behavior="smooth" suppressHydrationWarning className={`${spaceGrotesk.variable} ${jakarta.variable}`}>
      <head>
        <meta name="mitgo-verification" content="e64e7c6e-d239-45bb-a2d4-e80883b809cf" />
        <meta name="rating" content="adult" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <Script id="org-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }} />
        <Script id="website-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema()) }} />
      </head>
      <body className="min-h-screen bg-ink font-sans text-fg antialiased">
        <ThemeProvider>
          <SiteChrome>{children}</SiteChrome>
        </ThemeProvider>
      </body>
    </html>
  );
}
