export function faqSchema(
  questions: {
    question: string;
    answer: string;
  }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer,
      },
    })),
  };
}
import { SITE_URL } from "@/lib/site";
import type { DatingOffer } from "@/data/offers";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "OffersMania",
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    description:
      "Independent comparisons of adult dating sites by country for adults 18+. Homepage ranks free online dating for the USA and worldwide; dedicated pages target each country.",
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "OffersMania",
    url: SITE_URL,
    inLanguage: "en",
  };
}

export function offerItemListSchema(offers: DatingOffer[], path: string, name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    numberOfItems: offers.length,
    itemListElement: offers.map((offer, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: offer.name,
      description: `${offer.bestFor}. ${offer.tagline}`,
      url: `${SITE_URL}/go/${offer.slug}`,
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
