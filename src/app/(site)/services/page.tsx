import { CtaBanner, PageHero, ServiceCard } from "@/components/ui";
import { getServices, getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Physiotherapy & Wellness Services in Mississauga",
  description: "Physiotherapy, chiropractic care, massage therapy, acupuncture, pelvic floor physiotherapy, MVA & WSIB rehab, counselling, orthotics, braces and compression stockings in Clarkson, Mississauga.",
  path: "/services",
});

export default async function ServicesPage() {
  const [services, s] = await Promise.all([getServices(), getSettings()]);
  return (
    <>
      <PageHero eyebrow="Our Services" title="Comprehensive Care for Your Movement & Well-Being" text="Personalized, evidence-based treatment under one roof — from physiotherapy and chiropractic care to rehabilitation after accidents and workplace injuries." crumbs={[{ name: "Services" }]} />
      <section className="container-x section-y !pt-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{services.map((x, i) => <ServiceCard key={x.slug} s={x} i={i} />)}</div>
      </section>
      <CtaBanner bookingUrl={s.bookingUrl} phone={s.phone} phoneHref={s.phoneHref} title="Not sure which service is right for you?" text="Book an assessment and our team will recommend the best path forward." />
    </>
  );
}
