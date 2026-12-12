import DatingShell from "@/components/dating/DatingShell";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { getActiveCountry } from "@/lib/serverCountry";

export default async function SiteChrome({ children }: { children: React.ReactNode }) {
  const country = await getActiveCountry();
  return (
    <DatingShell>
      <Header activeCountryCode={country.code} />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </DatingShell>
  );
}
