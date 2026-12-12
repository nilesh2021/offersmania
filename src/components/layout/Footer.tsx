import Link from "next/link";

import Logo from "@/components/brand/Logo";
import { COUNTRIES } from "@/data/countries";
import Container from "@/components/ui/Container";

const guideLinks = [
  { href: "/casual-dating-sites", label: "Casual dating sites" },
  { href: "/local-dating-sites", label: "Local dating sites" },
  { href: "/mature-dating-sites", label: "Mature dating sites" },
  { href: "/senior-dating-sites", label: "Senior dating sites" },
  { href: "/tinder-alternatives", label: "Tinder alternatives" },
  { href: "/gaybloom", label: "LGBTQ+ dating for men" },
];

const companyLinks = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const legalLinks = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/disclaimer", label: "Disclaimer" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 border-t border-white/10 bg-black/40 text-slate-400 backdrop-blur-md">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo variant="onDark" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              Independent comparisons of adult dating sites for discreet 18+ chat and casual connections — ranked by country and intent.
            </p>
            <p className="mt-4 inline-flex rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#f3c9a8]">
              18+ only · Adults only
            </p>
          </div>
          <nav aria-label="Countries">
            <h3 className="font-display text-sm font-semibold text-white">By country</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {COUNTRIES.map((country) => (
                <li key={country.code}>
                  <Link href={country.path} className="transition hover:text-white">
                    Dating sites in {country.name.replace(/^the /, "")}
                  </Link>
                </li>
              ))}
              <li><Link href="/" className="transition hover:text-white">Worldwide rankings</Link></li>
            </ul>
          </nav>
          <nav aria-label="Dating guides">
            <h3 className="font-display text-sm font-semibold text-white">Dating guides</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {guideLinks.map((link) => (
                <li key={link.href}><Link href={link.href} className="transition hover:text-white">{link.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div>
            <nav aria-label="Company">
              <h3 className="font-display text-sm font-semibold text-white">Company</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {companyLinks.map((link) => (
                  <li key={link.href}><Link href={link.href} className="transition hover:text-white">{link.label}</Link></li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Legal" className="mt-6">
              <h3 className="font-display text-sm font-semibold text-white">Legal</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {legalLinks.map((link) => (
                  <li key={link.href}><Link href={link.href} className="transition hover:text-white">{link.label}</Link></li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} OffersMania. All rights reserved. 18+ only.</p>
          <p className="sm:text-right">Some links are affiliate partnerships. We may earn a commission at no extra cost to you. Photos from Unsplash.</p>
        </Container>
      </div>
    </footer>
  );
}
