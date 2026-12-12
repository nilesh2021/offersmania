import CountryPage from "@/components/dating/CountryPage";
import { countryByCode } from "@/data/countries";
import { buildDatingMetadata } from "@/lib/datingSeo";

export const metadata = buildDatingMetadata("/best-dating-sites-canada");

export default function BestDatingSitesCanadaPage() {
  return <CountryPage country={countryByCode("CA")} />;
}
