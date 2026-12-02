import Link from "next/link";
import { CalendarCheck, ExternalLink, MousePointerClick, ListChecks, MailCheck, Phone, ShieldCheck } from "lucide-react";
import { Accordion, Reveal } from "@/components/client";
import { PageHero } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { getFaqs, getServices, getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({ title: "Book an Appointment Online", description: "Book physiotherapy, chiropractic, massage therapy, acupuncture and more online with Go Active Physiotherapy in Mississauga via our secure Jane App booking.", path: "/booking" });

export default async function BookingPage() {
  const [s, services, faqs] = await Promise.all([getSettings(), getServices(), getFaqs()]);
  const steps = [
    { icon: MousePointerClick, t: "Open online booking", d: "Click “Book Online” to open our secure Jane App booking page." },
    { icon: ListChecks, t: "Choose a service & time", d: "Pick your service, practitioner and an available time that suits you." },
    { icon: MailCheck, t: "Get confirmation", d: "You'll receive an email confirmation and reminders before your visit." },
  ];
  return (
    <>
      <PageHero eyebrow="Booking" title="Book Your Appointment" text="Book online any time through our secure Jane App portal, or call our front desk during clinic hours." crumbs={[{ name: "Booking" }]}>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={s.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary !px-8 !py-4 text-base"><CalendarCheck className="h-5 w-5" />Book Online<ExternalLink className="h-4 w-4" /></a>
          <a href={`tel:${s.phoneHref}`} className="btn-outline !px-8 !py-4 text-base"><Phone className="h-5 w-5" />{s.phone}</a>
        </div>
      </PageHero>
      <section className="container-x section-y !pt-6">
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: I, t, d }, i) => (
            <Reveal as="li" key={t} delay={i * 0.1} className="card p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-grad-green text-white"><I className="h-6 w-6" aria-hidden /></span>
              <h2 className="mt-5 text-lg font-bold">{i + 1}. {t}</h2><p className="mt-2 text-sm leading-6">{d}</p>
            </Reveal>
          ))}
        </ol>
        <p className="mt-6 flex items-center gap-2 text-sm"><ShieldCheck className="h-4 w-4 text-brand" aria-hidden />Bookings are handled by Jane App, a secure Canadian practice-management platform. Your health information is not stored on this website.</p>
      </section>
      <section className="bg-offwhite section-y">
        <div className="container-x">
          <h2 className="h-section mb-10">Services you can book</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((x) => (
              <li key={x.slug} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-brand"><Icon name={x.icon} className="h-5 w-5" /></span>
                <Link href={`/services/${x.slug}`} className="font-semibold text-navy hover:text-brand">{x.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="container-x section-y grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="h-section">Booking questions</h2>
          <div className="card mt-8 p-6 text-sm">
            <p className="font-bold text-navy">Clinic hours</p>
            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">{s.hours.map((h) => <div key={h.day} className="contents"><dt>{h.day}</dt><dd className="font-semibold text-navy">{h.closed ? "Closed" : `${h.open} – ${h.close}`}</dd></div>)}</dl>
          </div>
        </div>
        <Accordion items={faqs.filter((f) => ["Booking", "Insurance"].includes(f.category)).concat(faqs.filter((f) => f.q.toLowerCase().includes("referral")))} />
      </section>
    </>
  );
}
