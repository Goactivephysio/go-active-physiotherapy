import { Accordion } from "@/components/client";
import { CtaBanner, JsonLd, PageHero } from "@/components/ui";
import { getFaqs, getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({ title: "Frequently Asked Questions", description: "Answers about referrals, booking, insurance direct billing, WSIB and motor vehicle accident care at Go Active Physiotherapy, Mississauga.", path: "/faq" });

export default async function FaqPage() {
  const [faqs, s] = await Promise.all([getFaqs(), getSettings()]);
  const groups = Array.from(new Set(faqs.map((f) => f.category || "General")));
  return (
    <>
      <PageHero eyebrow="FAQ" title="Frequently Asked Questions" text="Quick answers to common questions about our services, appointments and insurance." crumbs={[{ name: "FAQ" }]} />
      <section className="container-x max-w-4xl section-y !pt-6 space-y-12">
        {groups.map((g) => (
          <div key={g}><h2 className="mb-5 text-2xl font-bold">{g}</h2><Accordion items={faqs.filter((f) => (f.category || "General") === g)} /></div>
        ))}
        <p className="text-center">Still have questions? Call us at <a href={`tel:${s.phoneHref}`} className="font-semibold text-brand">{s.phone}</a>.</p>
      </section>
      <CtaBanner bookingUrl={s.bookingUrl} phone={s.phone} phoneHref={s.phoneHref} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    </>
  );
}
