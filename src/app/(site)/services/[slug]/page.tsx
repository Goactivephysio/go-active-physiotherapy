import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { CalendarCheck, Phone } from "lucide-react";
import { Accordion, Reveal, SafeImage } from "@/components/client";
import { CheckList, CtaBanner, JsonLd, PageHero, PractitionerCard, ServiceCard } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { getConditions, getPractitioners, getService, getServices, getSettings } from "@/lib/data";
import { SITE_URL, pageMeta } from "@/lib/site";

type P = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const s = await getService((await params).slug);
  if (!s) return {};
  return pageMeta({ title: s.metaTitle || `${s.title} in Mississauga`, description: s.metaDescription || `${s.short} ${s.title} at Go Active Physiotherapy in Clarkson, Mississauga.`, path: `/services/${s.slug}`, image: s.image });
}

export default async function ServicePage({ params }: P) {
  const { slug } = await params;
  const [svc, all, conditions, team, s] = await Promise.all([getService(slug), getServices(), getConditions(), getPractitioners(), getSettings()]);
  if (!svc) notFound();
  const related = conditions.filter((c) => svc.conditions.includes(c.slug));
  const practitioners = team.filter((p) => p.services.includes(svc.slug));
  const others = all.filter((x) => x.slug !== svc.slug).slice(0, 4);

  return (
    <>
      <PageHero eyebrow="Our Services" title={`${svc.title} in Mississauga`} text={svc.short} crumbs={[{ name: "Services", href: "/services" }, { name: svc.title }]}>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={s.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary"><CalendarCheck className="h-4 w-4" />Book {svc.title}</a>
          <a href={`tel:${s.phoneHref}`} className="btn-outline"><Phone className="h-4 w-4" />{s.phone}</a>
        </div>
      </PageHero>

      <section className="container-x section-y !pt-6">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-14">
            <Reveal>
              <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] shadow-lift">
                <SafeImage src={svc.image} alt={`${svc.title} at Go Active Physiotherapy`} fill priority sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
              </div>
            </Reveal>
            <Reveal><h2 className="text-3xl font-bold">Overview</h2><p className="mt-4 text-lg leading-8">{svc.overview}</p></Reveal>
            {svc.involves.length > 0 && <Reveal><h2 className="mb-5 text-3xl font-bold">What the treatment involves</h2><CheckList items={svc.involves} /></Reveal>}
            {svc.benefits.length > 0 && <Reveal><h2 className="mb-5 text-3xl font-bold">Potential benefits</h2><CheckList items={svc.benefits} /><p className="mt-4 text-xs">Individual results vary. Your practitioner will discuss what to expect based on your assessment.</p></Reveal>}
            {svc.expect.length > 0 && <Reveal><h2 className="mb-5 text-3xl font-bold">What to expect</h2><CheckList items={svc.expect} /></Reveal>}
            {svc.faqs.length > 0 && <Reveal><h2 className="mb-5 text-3xl font-bold">Frequently asked questions</h2><Accordion items={svc.faqs} /></Reveal>}
          </div>
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl bg-grad-navy p-7 text-white">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15"><Icon name={svc.icon} className="h-7 w-7" /></span>
              <h2 className="mt-5 text-2xl font-bold !text-white">Book {svc.title}</h2>
              <p className="mt-2 text-sm text-white/80">No referral needed to book. Direct billing available with many insurers.</p>
              <a href={s.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-white mt-6 w-full">Book Online</a>
              <a href={`tel:${s.phoneHref}`} className="mt-3 block text-center text-sm font-semibold text-brand-bright">or call {s.phone}</a>
            </div>
            {related.length > 0 && (
              <div className="card p-7">
                <h2 className="text-lg font-bold">Related conditions</h2>
                <ul className="mt-4 flex flex-wrap gap-2">{related.map((c) => <li key={c.slug}><Link href={`/conditions/${c.slug}`} className="inline-block rounded-full bg-mint px-3 py-1.5 text-sm font-medium text-brand hover:bg-brand hover:text-white">{c.name}</Link></li>)}</ul>
              </div>
            )}
          </aside>
        </div>
      </section>

      {practitioners.length > 0 && (
        <section className="bg-offwhite section-y">
          <div className="container-x">
            <h2 className="h-section mb-10">Your {svc.title.toLowerCase()} team</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{practitioners.map((p, i) => <PractitionerCard key={p.slug} p={p} i={i} bookingUrl={s.bookingUrl} />)}</div>
          </div>
        </section>
      )}

      <section className="container-x section-y">
        <h2 className="h-section mb-10">Related services</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{others.map((x, i) => <ServiceCard key={x.slug} s={x} i={i} />)}</div>
      </section>
      <CtaBanner bookingUrl={s.bookingUrl} phone={s.phone} phoneHref={s.phoneHref} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "MedicalTherapy", name: svc.title, description: svc.overview, url: `${SITE_URL}/services/${svc.slug}`, provider: { "@id": `${SITE_URL}/#clinic` } }} />
      {svc.faqs.length > 0 && <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: svc.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />}
    </>
  );
}
