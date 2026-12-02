import { Clock, Mail, MapPin, Navigation, Phone, Printer, MessageCircle } from "lucide-react";
import { ContactForm, Reveal } from "./client";
import type { Settings } from "@/lib/types";

export function ContactBlock({ s, services }: { s: Settings; services: string[] }) {
  const addr = `${s.address.line1}, ${s.address.city}, ${s.address.region} ${s.address.postal}`;
  const items = [
    { icon: MapPin, label: "Address", value: addr, href: s.mapsUrl, ext: true },
    { icon: Phone, label: "Phone", value: s.phone, href: `tel:${s.phoneHref}` },
    { icon: Printer, label: "Fax", value: s.fax },
    { icon: Mail, label: "Email", value: s.email, href: `mailto:${s.email}` },
    ...(s.whatsapp ? [{ icon: MessageCircle, label: "WhatsApp", value: s.whatsapp, href: `https://wa.me/${s.whatsapp.replace(/\D/g, "")}`, ext: true }] : []),
  ];
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] [&>*]:min-w-0">
      <Reveal dir="left" className="flex flex-col gap-6">
        <div className="card p-7">
          <ul className="space-y-5">
            {items.map(({ icon: I, label, value, href, ext }) => (
              <li key={label} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mint text-brand"><I className="h-5 w-5" aria-hidden /></span>
                <span className="min-w-0 [overflow-wrap:anywhere]"><span className="block text-xs font-bold uppercase tracking-wider text-slate-500">{label}</span>
                  {href ? <a href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="font-semibold text-navy hover:text-brand">{value}</a> : <span className="font-semibold text-navy">{value}</span>}</span>
              </li>
            ))}
            <li className="flex gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mint text-brand"><Clock className="h-5 w-5" aria-hidden /></span>
              <span className="flex-1"><span className="block text-xs font-bold uppercase tracking-wider text-slate-500">Hours</span>
                <dl className="mt-1 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-sm">{s.hours.map((h) => <div key={h.day} className="contents"><dt>{h.day}</dt><dd className="font-semibold text-navy">{h.closed ? "Closed" : `${h.open} – ${h.close}`}</dd></div>)}</dl></span>
            </li>
          </ul>
          <a href={s.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline mt-6 w-full"><Navigation className="h-4 w-4" />Get Directions</a>
        </div>
        <div className="overflow-hidden rounded-3xl shadow-soft">
          <iframe title="Map to Go Active Physiotherapy" src={`https://maps.google.com/maps?q=${encodeURIComponent(s.mapEmbedQuery)}&z=15&output=embed`} className="h-72 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </Reveal>
      <Reveal dir="right" className="card p-7 md:p-10">
        <h3 className="text-2xl font-bold">Send us a message</h3>
        <p className="mb-6 mt-2 text-sm">Questions about services, insurance or availability? We&apos;ll get back to you. To book directly, use our online booking.</p>
        <ContactForm services={services} />
      </Reveal>
    </div>
  );
}
