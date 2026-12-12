import CountryPage from "@/components/dating/CountryPage";
import { countryByCode } from "@/data/countries";
import { buildDatingMetadata } from "@/lib/datingSeo";

export const metadata = buildDatingMetadata("/best-dating-sites-usa");

export default function BestDatingSitesUsaPage() {
  return <CountryPage country={countryByCode("US")} />;
}
