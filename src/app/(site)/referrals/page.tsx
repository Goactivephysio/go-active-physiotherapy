import { CalendarCheck, Mail, MapPin, Phone, Printer } from "lucide-react";
import { Reveal, SafeImage } from "@/components/client";
import { CtaBanner, PageHero } from "@/components/ui";
import { getPage, getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({ title: "Physiotherapy Referrals in Mississauga", description: "Information for physicians and patients on referrals to Go Active Physiotherapy in Clarkson, Mississauga.", path: "/referrals" });

export default async function ReferralsPage() {
  const [s, page] = await Promise.all([getSettings(), getPage("referrals")]);
  return (
    <>
      <PageHero eyebrow="Referrals" title="Referrals for Physiotherapy in Mississauga" text="Patients can book directly without a referral. Healthcare providers are welcome to refer patients to our team." crumbs={[{ name: "Referrals" }]} />
      <section className="container-x section-y !pt-6">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <Reveal dir="left">
            {page?.body ? <div className="prose-ga" dangerouslySetInnerHTML={{ __html: page.body }} /> : (
              <div className="prose-ga">
                <h2>For patients</h2>
                <p>You don&apos;t need a doctor&apos;s referral to book physiotherapy, chiropractic care or massage therapy with us. Some extended health insurance plans ask for a referral before they reimburse treatment, so please check your policy.</p>
                <p>For WSIB claims, a doctor&apos;s referral isn&apos;t required, but your employer must report the injury to WSIB first.</p>
                <h2>For healthcare providers</h2>
                <p>We welcome referrals from physicians, nurse practitioners and other healthcare providers. Please send referrals by fax or contact the clinic directly using the details below.</p>
              </div>
            )}
            <ul className="card mt-8 space-y-4 p-7">
              <li className="flex gap-3"><Printer className="h-5 w-5 text-brand" aria-hidden /><span><strong className="text-navy">Fax referrals:</strong> {s.fax}</span></li>
              <li className="flex gap-3"><Phone className="h-5 w-5 text-brand" aria-hidden /><a href={`tel:${s.phoneHref}`} className="hover:text-brand"><strong className="text-navy">Phone:</strong> {s.phone}</a></li>
              <li className="flex gap-3"><Mail className="h-5 w-5 text-brand" aria-hidden /><a href={`mailto:${s.email}`} className="hover:text-brand"><strong className="text-navy">Email:</strong> {s.email}</a></li>
              <li className="flex gap-3"><MapPin className="h-5 w-5 text-brand" aria-hidden /><span>{s.address.line1}, {s.address.city}, {s.address.region} {s.address.postal}</span></li>
            </ul>
            <a href={s.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6"><CalendarCheck className="h-4 w-4" />Book Appointment</a>
          </Reveal>
          <Reveal dir="right" className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift">
            <SafeImage src="/images/referrals.webp" alt="Referrals to Go Active Physiotherapy" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
        </div>
      </section>
      <CtaBanner bookingUrl={s.bookingUrl} phone={s.phone} phoneHref={s.phoneHref} />
    </>
  );
}
