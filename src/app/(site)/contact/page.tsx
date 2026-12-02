import { ContactBlock } from "@/components/ContactBlock";
import { PageHero } from "@/components/ui";
import { getServices, getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({ title: "Contact Us — Physiotherapy Clinic Mississauga", description: "Contact Go Active Physiotherapy at 802 Southdown Rd, Unit C1, Mississauga. Call (289) 633-1222 or send us a message.", path: "/contact" });

export default async function ContactPage() {
  const [s, services] = await Promise.all([getSettings(), getServices()]);
  return (
    <>
      <PageHero eyebrow="Contact Us" title="We're Here to Help" text={`Call us, send a message or visit our Clarkson clinic — ${s.address.note.toLowerCase()}.`} crumbs={[{ name: "Contact" }]} />
      <section className="container-x section-y !pt-6"><ContactBlock s={s} services={services.map((x) => x.title)} /></section>
    </>
  );
}
