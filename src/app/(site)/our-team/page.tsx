import { CtaBanner, PageHero, PractitionerCard } from "@/components/ui";
import { getPractitioners, getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({ title: "Our Team — Physiotherapists & Practitioners in Mississauga", description: "Meet the registered physiotherapists and practitioners at Go Active Physiotherapy in Clarkson, Mississauga.", path: "/our-team" });

export default async function TeamPage() {
  const [team, s] = await Promise.all([getPractitioners(), getSettings()]);
  return (
    <>
      <PageHero eyebrow="Our Team" title="Experienced Professionals Who Truly Care" text="A compassionate, multidisciplinary team committed to helping you move better, feel better and live a more active life." crumbs={[{ name: "Our Team" }]} />
      <section className="container-x section-y !pt-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{team.map((p, i) => <PractitionerCard key={p.slug} p={p} i={i} bookingUrl={s.bookingUrl} />)}</div>
      </section>
      <CtaBanner bookingUrl={s.bookingUrl} phone={s.phone} phoneHref={s.phoneHref} />
    </>
  );
}
