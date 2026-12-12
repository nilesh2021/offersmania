import CountryPage from "@/components/dating/CountryPage";
import { countryByCode } from "@/data/countries";
import { buildDatingMetadata } from "@/lib/datingSeo";

export const metadata = buildDatingMetadata("/best-dating-sites-australia");

export default function BestDatingSitesAustraliaPage() {
  return <CountryPage country={countryByCode("AU")} />;
}
