import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ConditionCard, CtaBanner, PageHero } from "@/components/ui";
import { Reveal } from "@/components/client";
import { getConditions, getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Conditions We Treat in Mississauga",
  description: "Back pain, neck pain, sciatica, sports injuries, arthritis, whiplash, frozen shoulder, plantar fasciitis and 60+ more conditions treated at Go Active Physiotherapy, Mississauga.",
  path: "/conditions",
});

export default async function ConditionsPage() {
  const [conditions, s] = await Promise.all([getConditions(), getSettings()]);
  const featured = conditions.filter((c) => c.featured);
  const rest = [...conditions].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <>
      <PageHero eyebrow="Conditions We Treat" title="Helping You Get Back to What You Love" text="We assess and treat a wide range of musculoskeletal, neurological and movement-related conditions for patients of all ages." crumbs={[{ name: "Conditions" }]} />
      <section className="container-x section-y !pt-6">
        <h2 className="h-section mb-10">Common conditions</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{featured.map((c, i) => <ConditionCard key={c.slug} c={c} i={i} />)}</div>
      </section>
      <section className="bg-offwhite section-y">
        <div className="container-x">
          <h2 className="h-section mb-10">All conditions A–Z</h2>
          <Reveal>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((c) => (
                <li key={c.slug}><Link href={`/conditions/${c.slug}`} className="group flex items-center justify-between rounded-2xl bg-white px-5 py-4 font-semibold text-navy shadow-sm transition hover:-translate-y-0.5 hover:text-brand hover:shadow-soft">{c.name}<ArrowRight className="h-4 w-4 text-brand opacity-0 transition group-hover:opacity-100" aria-hidden /></Link></li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
      <CtaBanner bookingUrl={s.bookingUrl} phone={s.phone} phoneHref={s.phoneHref} title="Don't see your condition listed?" text="Call us or book an assessment — we'll let you know how we can help." />
    </>
  );
}
