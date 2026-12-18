import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToTop, MobileBookingBar, ScrollProgress } from "@/components/client";
import { JsonLd } from "@/components/ui";
import { getConditions, getPractitioners, getServices, getSettings } from "@/lib/data";
import { clinicJsonLd, websiteJsonLd } from "@/lib/site";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [s, services, conditions, team] = await Promise.all([getSettings(), getServices(), getConditions(), getPractitioners()]);
  return (
    <>
      <ScrollProgress />
      <Header
        logoUrl={s.logoUrl}
        services={services.map(({ slug, title, icon, short }) => ({ slug, title, icon, short }))}
        conditions={conditions.map(({ slug, name, icon }) => ({ slug, title: name, icon }))}
        info={{ phone: s.phone, phoneHref: s.phoneHref, address: `${s.address.line1}, ${s.address.city}, ${s.address.region}`, hours: s.hoursSummary, bookingUrl: s.bookingUrl, social: s.social }}
      />
      <main id="main">{children}</main>
      <Footer s={s} services={services} />
      <BackToTop />
      <MobileBookingBar bookingUrl={s.bookingUrl} phoneHref={s.phoneHref} />
      <JsonLd data={clinicJsonLd(s, { services, team })} />
      <JsonLd data={websiteJsonLd(s.siteName)} />
    </>
  );
}
