/**
 * Photography for the dating site.
 * Licensed stock photos (Unsplash License) stored locally in
 * public/images/dating — no hotlinking. Tasteful, adult (18+) dating themes.
 */
export type SiteImage = { src: string; alt: string };

export const HERO_IMAGES: [SiteImage, SiteImage, SiteImage] = [
  { src: "/images/dating/hero-woman.jpg", alt: "Woman smiling on a night out" },
  { src: "/images/dating/hero-couple.jpg", alt: "Couple silhouetted together at sunset" },
  { src: "/images/dating/hero-man.jpg", alt: "Man smiling on a night out" },
];

export const OFFER_IMAGES: Record<string, SiteImage> = {
  realsexclub: {
    src: "/images/dating/offer-realsexclub.jpg",
    alt: "Couple making a heart shape with their hands at sunset",
  },
  fuckfinder: {
    src: "/images/dating/offer-fuckfinder.jpg",
    alt: "City skyline at dusk, where local members meet",
  },
  singleflirt: {
    src: "/images/dating/offer-cheekycrush.jpg",
    alt: "Adult smiling while out with friends",
  },
  manfinder: {
    src: "/images/dating/hero-man.jpg",
    alt: "Man smiling on a night out",
  },
  fremdgehen69: {
    src: "/images/dating/country-germany.jpg",
    alt: "Brandenburg Gate in Berlin at dusk",
  },
};

export function offerImage(slug: string): SiteImage {
  return OFFER_IMAGES[slug] ?? HERO_IMAGES[1];
}