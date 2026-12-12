import Image from "next/image";
import Link from "next/link";

import { HERO_IMAGES, type SiteImage } from "@/lib/images";

type Cta = {
  href: string;
  label: string;
  external?: boolean;
};

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle: string;
  primary: Cta;
  secondary?: Cta;
  /** Three portrait photos for the hero stack. Defaults to the site hero trio. */
  images?: [SiteImage, SiteImage, SiteImage];
  /** Single wide photo (used on country pages). Takes precedence over the stack. */
  image?: SiteImage;
};

function PhotoStack({ images }: { images: [SiteImage, SiteImage, SiteImage] }) {
  const [left, center, right] = images;
  const card =
    "relative overflow-hidden rounded-3xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.45)]";
  return (
    <div className="relative mx-auto mt-8 flex max-w-lg items-end justify-center gap-3 sm:mt-10 sm:gap-4" role="img" aria-label={center.alt}>
      <div className={`${card} hidden h-56 w-36 -rotate-6 sm:block sm:h-64 sm:w-44`} aria-hidden>
        <Image src={left.src} alt="" fill sizes="176px" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
      </div>
      <div className={`${card} z-10 h-60 w-44 sm:h-72 sm:w-52`}>
        <Image src={center.src} alt="" fill priority sizes="208px" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <span className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/55 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
          Real members · 18+
        </span>
      </div>
      <div className={`${card} hidden h-56 w-36 rotate-6 sm:block sm:h-64 sm:w-44`} aria-hidden>
        <Image src={right.src} alt="" fill sizes="176px" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
      </div>
    </div>
  );
}

function WidePhoto({ image }: { image: SiteImage }) {
  return (
    <div className="relative mx-auto mt-8 aspect-[16/8] w-full max-w-3xl overflow-hidden rounded-3xl border border-white/20 shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:mt-10">
      <Image src={image.src} alt={image.alt} fill priority sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
    </div>
  );
}

export default function DatingHero({
  eyebrow = "Adult connections · discreet",
  title,
  subtitle,
  primary,
  secondary,
  images = HERO_IMAGES,
  image,
}: Props) {
  const primaryClass =
    "stay-white inline-flex items-center justify-center rounded-full bg-[#d4af37] px-8 py-4 text-sm font-semibold tracking-tight text-[#1a1204] shadow-[0_10px_30px_rgba(212,175,55,0.35)] transition hover:scale-[1.03] hover:bg-[#e4c45a]";
  const secondaryClass =
    "inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/12";

  return (
    <section className="relative px-4 pb-8 pt-8 md:pb-10 md:pt-10">
      <div className="mx-auto max-w-5xl text-center">
        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#f3c9a8] backdrop-blur-md sm:text-xs">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-400" />
          </span>
          {eyebrow}
        </span>

        <h1 className="font-display mx-auto max-w-4xl text-3xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
          {title}
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 md:text-base">
          {subtitle}
        </p>

        <div className="mt-6 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
          {primary.external ? (
            <a
              href={primary.href}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className={`${primaryClass} px-6 py-3`}
            >
              {primary.label}
            </a>
          ) : (
            <Link href={primary.href} rel="nofollow sponsored" className={`${primaryClass} px-6 py-3`}>
              {primary.label}
            </Link>
          )}
          {secondary &&
            (secondary.external ? (
              <a href={secondary.href} className={`${secondaryClass} px-6 py-3`}>
                {secondary.label}
              </a>
            ) : (
              <Link href={secondary.href} className={`${secondaryClass} px-6 py-3`}>
                {secondary.label}
              </Link>
            ))}
        </div>

        {image ? <WidePhoto image={image} /> : <PhotoStack images={images} />}
      </div>
    </section>
  );
}
