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
  realsexclub: { src: "/images/dating/offer-realsexclub.jpg", alt: "Couple making a heart shape with their hands at sunset" },
  naughtycharm: { src: "/images/dating/offer-naughtycharm.jpg", alt: "Woman smiling warmly at the camera" },
  cheekycrush: { src: "/images/dating/offer-cheekycrush.jpg", alt: "Woman laughing while out with friends" },
  dirtydating: { src: "/images/dating/offer-dirtydating.jpg", alt: "Cocktail being poured in a dim bar" },
  fuckfinder: { src: "/images/dating/offer-fuckfinder.jpg", alt: "City skyline at dusk, where local members meet" },
  fetishpartner: { src: "/images/dating/offer-fetishpartner.jpg", alt: "Confident woman in alternative fashion portrait" },
  gaybloom: { src: "/images/dating/offer-gaybloom.jpg", alt: "Man smiling at the camera" },
  pridepair: { src: "/images/dating/offer-pridepair.jpg", alt: "Friends enjoying a social gathering outdoors" },
  milffinder: { src: "/images/dating/offer-milffinder.jpg", alt: "Confident mature woman smiling" },
  grannyhunter: { src: "/images/dating/offer-grannyhunter.jpg", alt: "Older man smiling at the camera" },
};

export function offerImage(slug: string): SiteImage {
  return OFFER_IMAGES[slug] ?? HERO_IMAGES[1];
}
