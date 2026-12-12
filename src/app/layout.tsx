import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";

import SiteChrome from "@/components/layout/SiteChrome";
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
    default: "Best Adult Dating Sites (2026) | OffersMania",
    template: "%s | OffersMania",
  },
  description:
    "Compare the best adult dating sites by country for discreet 18+ connections, casual chat, and chemistry. Free-to-join rankings updated for 2026.",
  keywords: ["adult dating sites", "best dating sites by country", "casual dating", "18+ dating", "discreet dating"],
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
      </head>
      <body className="min-h-screen bg-ink font-sans text-fg antialiased">
        <ThemeProvider>
          <SiteChrome>{children}</SiteChrome>
        </ThemeProvider>
      </body>
    </html>
  );
}
