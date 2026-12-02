import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToTop, MobileBookingBar, ScrollProgress } from "@/components/client";
import { JsonLd } from "@/components/ui";
import { getConditions, getServices, getSettings } from "@/lib/data";
import { clinicJsonLd } from "@/lib/site";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [s, services, conditions] = await Promise.all([getSettings(), getServices(), getConditions()]);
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
      <JsonLd data={clinicJsonLd(s)} />
    </>
  );
}
