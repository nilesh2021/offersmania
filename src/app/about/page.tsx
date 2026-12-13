import type { Metadata } from "next";
import { Compass, Globe2, HeartHandshake, LineChart, ShieldCheck } from "lucide-react";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { COUNTRIES } from "@/data/countries";

export const metadata: Metadata = {
  title: "About OffersMania — Adult Dating Comparisons",
  description: "OffersMania publishes independent, country-by-country comparisons of adult dating sites for adults 18+.",
};

const pillars = [
  { icon: Compass, title: "Clear rankings", text: "We rank adult dating platforms by intent — casual, local, mature, serious — and by country, so you compare rooms that fit what you want." },
  { icon: Globe2, title: "Country by country", text: `Coverage starts with ${COUNTRIES.map((c) => c.name.replace(/^the /, "")).join(", ")}, plus worldwide rankings. Rankings differ by country because member bases differ.` },
  { icon: LineChart, title: "Small catalog", text: "We promote a handful of CrakRevenue SOI offers—FuckFinder, RealSexClub, SingleFlirt, ManFinder, and Germany-only Fremdgehen69—through /go tracking links." },
  { icon: ShieldCheck, title: "Safety first", text: "Every site listed here is 18+ only. We flag privacy controls, blocking and reporting, and remind readers to never send money." },
  { icon: HeartHandshake, title: "Affiliate-aware", text: "Some outbound links are partnerships and may earn a commission at no extra cost to you. Rankings stay editorial; we disclose the model openly." },
];

export default function AboutPage() {
  return (
    <div className="text-white">
      <section className="relative overflow-hidden px-4 py-20">
        <Container size="md" className="relative z-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f3c9a8]">About · 18+</p>
          <h1 className="font-display mt-4 text-4xl font-bold md:text-6xl">Adult dating, compared by country.</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            OffersMania is an 18+ comparison site. We do not run a dating app—we explain a tiny set of affiliate offers, pass clicks through /go for transparent tracking, and keep the homepage identical worldwide.
          </p>
        </Container>
      </section>
      <section className="border-t border-white/10 px-4 py-16">
        <Container>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl border border-white/12 bg-white/[0.05] p-7 backdrop-blur-xl">
                  <Icon className="h-5 w-5 text-[#f3c9a8]" strokeWidth={1.75} />
                  <h2 className="font-display mt-4 text-xl font-semibold">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.text}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>
      <section className="px-4 pb-24">
        <Container size="md" className="text-center">
          <h2 className="font-display text-3xl font-bold">Questions or a correction?</h2>
          <p className="mx-auto mt-3 max-w-lg text-slate-400">If a ranking looks off or a platform has changed, we want to hear it.</p>
          <div className="mt-8"><Button href="/contact" variant="primary">Contact the team</Button></div>
        </Container>
      </section>
    </div>
  );
}
