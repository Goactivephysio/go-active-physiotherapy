import Link from "next/link";
import { ArrowRight, BadgeCheck, Compass, Eye, MapPin } from "lucide-react";
import { Reveal, SafeImage } from "@/components/client";
import { CtaBanner, PageHero, PractitionerCard, SectionHeading } from "@/components/ui";
import { getGallery, getPage, getPractitioners, getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({ title: "About Us — Physiotherapy Clinic in Clarkson, Mississauga", description: "Go Active Physiotherapy is a multidisciplinary clinic in Clarkson, Mississauga offering personalized, evidence-based physiotherapy and wellness care for all ages.", path: "/about" });

export default async function AboutPage() {
  const [s, team, gallery, page] = await Promise.all([getSettings(), getPractitioners(), getGallery(), getPage("about")]);
  const why = ["Experienced, caring practitioners", "Personalized treatment plans", "Education so you understand your care", "Modern, welcoming clinic", "Convenient Clarkson location near the GO station", "Direct billing to many insurers"];
  return (
    <>
      <PageHero eyebrow="About Us" title="Results-Driven Recovery That Gets You Active Again" text="Welcome to Go Active Physiotherapy in Clarkson, Mississauga — evidence-based care, friendly staff and short wait times." crumbs={[{ name: "About Us" }]} />
      <section className="container-x section-y !pt-6">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal dir="left" className="relative aspect-[7/5] overflow-hidden rounded-[2rem] shadow-lift">
            <SafeImage src={s.about.image} alt="Go Active Physiotherapy clinic" fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
          <Reveal dir="right">
            <h2 className="h-section">{s.about.heading}</h2>
            {page?.body ? <div className="prose-ga mt-5" dangerouslySetInnerHTML={{ __html: page.body }} /> : (
              <div className="prose-ga mt-5">
                <p>{s.about.text}</p>
                <p>Our team treats musculoskeletal conditions, injuries and chronic pain with a holistic, individualized approach — combining hands-on care, exercise and education so you can understand your body and stay active.</p>
              </div>
            )}
            <p className="mt-4 flex items-center gap-2 font-semibold text-navy"><MapPin className="h-5 w-5 text-brand" aria-hidden />{s.address.line1}, {s.address.city} — {s.address.note}</p>
          </Reveal>
        </div>
      </section>
      <section className="bg-offwhite section-y">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {[{ icon: Compass, t: "Our Mission", d: s.about.mission }, { icon: Eye, t: "Our Vision", d: s.about.vision }].map(({ icon: I, t, d }, i) => (
            <Reveal key={t} delay={i * 0.1} className="card p-8">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-grad-green text-white"><I className="h-6 w-6" aria-hidden /></span>
              <h2 className="mt-5 text-2xl font-bold">{t}</h2><p className="mt-3 leading-7">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="container-x section-y">
        <SectionHeading center eyebrow="Why Choose Us" title="Care You Can Trust" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {why.map((t, i) => <Reveal as="li" key={t} delay={(i % 3) * 0.07} className="flex items-center gap-3 rounded-2xl bg-mint p-5 font-semibold text-navy"><BadgeCheck className="h-6 w-6 shrink-0 text-brand" aria-hidden />{t}</Reveal>)}
        </ul>
        {s.insurers.length > 0 && (
          <div className="mt-14 text-center">
            <h2 className="text-xl font-bold">Direct billing partners include</h2>
            <ul className="mt-5 flex flex-wrap justify-center gap-3">{s.insurers.map((n) => <li key={n} className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-navy">{n}</li>)}</ul>
            <p className="mt-3 text-xs">Contact us to confirm coverage for your plan.</p>
          </div>
        )}
      </section>
      {gallery.length > 0 && (
        <section className="bg-offwhite section-y">
          <div className="container-x">
            <SectionHeading eyebrow="Our Clinic" title="Take a look inside" />
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {gallery.map((g, i) => (
                <Reveal key={g._id ?? i} delay={(i % 3) * 0.06} className="group relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <SafeImage src={g.image} alt={g.alt} fill sizes="(min-width:768px) 33vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  {g.caption && <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/80 p-3 text-sm text-white">{g.caption}</span>}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
      <section className="container-x section-y">
        <SectionHeading eyebrow="Our Team" title="Meet the people behind your care" action={<Link href="/our-team" className="btn-outline shrink-0">Full Team<ArrowRight className="h-4 w-4" /></Link>} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{team.slice(0, 3).map((p, i) => <PractitionerCard key={p.slug} p={p} i={i} bookingUrl={s.bookingUrl} />)}</div>
      </section>
      <CtaBanner bookingUrl={s.bookingUrl} phone={s.phone} phoneHref={s.phoneHref} />
    </>
  );
}
