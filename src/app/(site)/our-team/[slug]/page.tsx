import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { CalendarCheck } from "lucide-react";
import { Reveal, SafeImage } from "@/components/client";
import { CtaBanner, JsonLd, PageHero } from "@/components/ui";
import { getPractitioner, getPractitioners, getServices, getSettings } from "@/lib/data";
import { SITE_URL, pageMeta } from "@/lib/site";

type P = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPractitioners()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = await getPractitioner((await params).slug);
  return p ? pageMeta({ title: `${p.name}, ${p.designation}`, description: p.short, path: `/our-team/${p.slug}`, image: p.photo || undefined }) : {};
}

export default async function PractitionerPage({ params }: P) {
  const { slug } = await params;
  const [p, services, s] = await Promise.all([getPractitioner(slug), getServices(), getSettings()]);
  if (!p) notFound();
  const svc = services.filter((x) => p.services.includes(x.slug));
  return (
    <>
      <PageHero eyebrow={p.designation} title={p.name} crumbs={[{ name: "Our Team", href: "/our-team" }, { name: p.name }]} />
      <section className="container-x section-y !pt-6">
        <div className="grid gap-12 lg:grid-cols-[380px_1fr]">
          <Reveal dir="left">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-mint shadow-lift">
              {p.photo ? <SafeImage src={p.photo} alt={`${p.name}, ${p.designation}`} fill priority sizes="380px" className="object-cover object-top" />
                : <div className="flex h-full items-center justify-center bg-grad-green font-display text-8xl font-extrabold text-white/90" aria-hidden>{p.name.split(" ").map((w) => w[0]).join("")}</div>}
            </div>
          </Reveal>
          <Reveal dir="right">
            <p className="font-semibold text-brand">{p.designation}{p.credentials ? ` · ${p.credentials}` : ""}</p>
            {p.specialty && <p className="mt-1 text-sm">Focus: {p.specialty}</p>}
            <div className="prose-ga mt-6">{(p.bio || "").split(/\n\n+/).map((t, i) => <p key={i}>{t}</p>)}</div>
            {svc.length > 0 && (
              <>
                <h2 className="mt-8 text-xl font-bold">Services</h2>
                <ul className="mt-3 flex flex-wrap gap-2">{svc.map((x) => <li key={x.slug}><Link href={`/services/${x.slug}`} className="inline-block rounded-full bg-mint px-3 py-1.5 text-sm font-medium text-brand hover:bg-brand hover:text-white">{x.title}</Link></li>)}</ul>
              </>
            )}
            <a href={p.bookingUrl || s.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8"><CalendarCheck className="h-4 w-4" />Book with {p.name.split(" ")[0]}</a>
          </Reveal>
        </div>
      </section>
      <CtaBanner bookingUrl={s.bookingUrl} phone={s.phone} phoneHref={s.phoneHref} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Person", name: p.name, jobTitle: p.designation, image: p.photo || undefined, url: `${SITE_URL}/our-team/${p.slug}`, worksFor: { "@id": `${SITE_URL}/#clinic` } }} />
    </>
  );
}
