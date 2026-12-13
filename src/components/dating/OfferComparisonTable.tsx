import Link from "next/link";

import type { DatingOffer, TrackingCountry } from "@/data/offers";
import { goHref } from "@/lib/goHref";

type Props = {
  offers: DatingOffer[];
  trackingCountry: TrackingCountry;
};

export default function OfferComparisonTable({ offers, trackingCountry }: Props) {
  return (
    <section className="px-4 py-8 md:py-10">
      <div className="mx-auto max-w-4xl">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#f3c9a8]">
          Side by side
        </p>
        <h2 className="font-display mt-2 text-center text-2xl font-bold text-white md:text-3xl">
          Quick comparison
        </h2>
        <div className="mt-6 overflow-x-auto rounded-xl border border-white/12">
          <table className="w-full min-w-[32rem] border-collapse text-left text-sm text-slate-200">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.04] text-xs uppercase tracking-[0.14em] text-[#f3c9a8]">
                <th className="px-4 py-3 font-semibold">Platform</th>
                <th className="px-4 py-3 font-semibold">Best for</th>
                <th className="px-4 py-3 font-semibold">Highlights</th>
                <th className="px-4 py-3 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {offers.map((offer) => (
                <tr key={offer.slug} className="border-b border-white/8 last:border-0">
                  <td className="px-4 py-4 font-display font-semibold text-white">{offer.name}</td>
                  <td className="px-4 py-4 text-slate-300">{offer.bestFor}</td>
                  <td className="px-4 py-4 text-slate-400">{offer.bullets.join(" · ")}</td>
                  <td className="px-4 py-4 text-right">
                    <Link
                      href={goHref(offer.slug, trackingCountry, "table")}
                      rel="nofollow sponsored noopener noreferrer"
                      className="stay-white inline-flex rounded-full bg-rose-600/90 px-4 py-2 text-xs font-semibold text-white transition hover:bg-rose-500"
                    >
                      Join free
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
