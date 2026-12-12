import CountryPage from "@/components/dating/CountryPage";
import { countryByCode } from "@/data/countries";
import { buildDatingMetadata } from "@/lib/datingSeo";

export const metadata = buildDatingMetadata("/best-dating-sites-uk");

export default function BestDatingSitesUkPage() {
  return <CountryPage country={countryByCode("GB")} />;
}
