import CountryPage from "@/components/dating/CountryPage";
import { countryByCode } from "@/data/countries";
import { buildDatingMetadata } from "@/lib/datingSeo";

export const metadata = buildDatingMetadata("/best-dating-sites-germany");

export default function BestDatingSitesGermanyPage() {
  return <CountryPage country={countryByCode("DE")} />;
}
