import Image from "next/image";
import Link from "next/link";

import type { DatingOffer, TrackingCountry } from "@/data/offers";
import { goHref } from "@/lib/goHref";
import { offerImage } from "@/lib/images";

type Props = {
  offer: DatingOffer;
  trackingCountry: TrackingCountry;
  title: string;
  body: string;
  badge?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export default function NicheOfferSection({
  offer,
  trackingCountry,
  title,
  body,
  badge = "Niche pick",
  secondaryHref,
  secondaryLabel,
}: Props) {
  const image = offerImage(offer.slug);
  const ctaHref = goHref(offer.slug, trackingCountry, "niche");

  return (
    <section className="px-4 py-8 md:py-10">
      <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-white/12 bg-white/[0.05] backdrop-blur-xl">
        <div className="flex flex-col md:flex-row">
          <div className="relative h-48 w-full md:h-auto md:w-2/5">
            <Image src={image.src} alt={image.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 40vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent md:bg-gradient-to-r" />
          </div>
          <div className="flex flex-1 flex-col gap-4 p-6">
            <span className="w-fit rounded-full border border-white/15 bg-black/25 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f3c9a8]">
              {badge}
            </span>
            <h2 className="font-display text-2xl font-bold text-white">{title}</h2>
            <p className="text-sm leading-relaxed text-slate-300">{body}</p>
            <p className="text-xs uppercase tracking-[0.14em] text-[#f3c9a8]">{offer.bestFor}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={ctaHref}
                rel="nofollow sponsored noopener noreferrer"
                className="stay-white inline-flex items-center justify-center rounded-full bg-rose-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(225,29,72,0.35)] transition hover:bg-rose-500"
              >
                Visit {offer.name}
              </Link>
              {secondaryHref && secondaryLabel && (
                <Link
                  href={secondaryHref}
                  className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-rose-400/40 hover:text-white"
                >
                  {secondaryLabel}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}