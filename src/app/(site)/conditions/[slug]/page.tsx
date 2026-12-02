import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { CalendarCheck } from "lucide-react";
import { Reveal, SafeImage } from "@/components/client";
import { CtaBanner, JsonLd, PageHero, ServiceCard } from "@/components/ui";
import { getCondition, getConditions, getServices, getSettings } from "@/lib/data";
import { SITE_URL, pageMeta } from "@/lib/site";

type P = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getConditions()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const c = await getCondition((await params).slug);
  if (!c) return {};
  return pageMeta({ title: c.metaTitle || `${c.name} Treatment in Mississauga`, description: c.metaDescription || `${c.summary} Book with Go Active Physiotherapy in Clarkson, Mississauga.`, path: `/conditions/${c.slug}`, image: c.image || undefined });
}

export default async function ConditionPage({ params }: P) {
  const { slug } = await params;
  const [c, all, services, s] = await Promise.all([getCondition(slug), getConditions(), getServices(), getSettings()]);
  if (!c) notFound();
  const svc = services.filter((x) => c.services.includes(x.slug));
  const others = all.filter((x) => x.featured && x.slug !== c.slug).slice(0, 6);
  return (
    <>
      <PageHero eyebrow="Conditions We Treat" title={`${c.name} Treatment in Mississauga`} text={c.summary} crumbs={[{ name: "Conditions", href: "/conditions" }, { name: c.name }]}>
        <a href={s.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8"><CalendarCheck className="h-4 w-4" />Book an Assessment</a>
      </PageHero>
      <section className="container-x section-y !pt-6">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <Reveal className="space-y-6">
            {c.image && <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] shadow-lift"><SafeImage src={c.image} alt={`${c.name} treatment`} fill priority sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" /></div>}
            {c.body ? <div className="prose-ga" dangerouslySetInnerHTML={{ __html: c.body }} /> : (
              <div className="prose-ga">
                <h2>How we can help</h2>
                <p>Every person&apos;s experience of {c.name.toLowerCase()} is different. Your first visit starts with a thorough assessment so we understand your symptoms, history and goals.</p>
                <p>From there, your practitioner will explain the findings and recommend a personalized plan, which may combine hands-on treatment, exercise and education across our services below.</p>
                <p>If your symptoms suggest you need care elsewhere, we will tell you and help you take the next step.</p>
              </div>
            )}
          </Reveal>
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl bg-grad-navy p-7 text-white">
              <h2 className="text-2xl font-bold !text-white">Get assessed</h2>
              <p className="mt-2 text-sm text-white/80">No referral needed. Evening and Saturday appointments available.</p>
              <a href={s.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-white mt-6 w-full">Book Online</a>
            </div>
            <div className="card p-7">
              <h2 className="text-lg font-bold">Other conditions</h2>
              <ul className="mt-4 flex flex-wrap gap-2">{others.map((o) => <li key={o.slug}><Link href={`/conditions/${o.slug}`} className="inline-block rounded-full bg-mint px-3 py-1.5 text-sm font-medium text-brand hover:bg-brand hover:text-white">{o.name}</Link></li>)}</ul>
            </div>
          </aside>
        </div>
      </section>
      {svc.length > 0 && (
        <section className="bg-offwhite section-y">
          <div className="container-x">
            <h2 className="h-section mb-10">Treatments that may help</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{svc.map((x, i) => <ServiceCard key={x.slug} s={x} i={i} />)}</div>
          </div>
        </section>
      )}
      <CtaBanner bookingUrl={s.bookingUrl} phone={s.phone} phoneHref={s.phoneHref} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "MedicalCondition", name: c.name, description: c.summary, url: `${SITE_URL}/conditions/${c.slug}` }} />
    </>
  );
}
