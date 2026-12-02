import Link from "next/link";
import { Clock, Mail, MapPin, Phone, Printer, CalendarCheck } from "lucide-react";
import { Logo } from "./Logo";
import { SocialLinks } from "./Social";
import type { Settings, ServiceDoc } from "@/lib/types";

export function Footer({ s, services }: { s: Settings; services: Pick<ServiceDoc, "slug" | "title">[] }) {
  const quick = [["About Us", "/about"], ["Our Team", "/our-team"], ["Conditions", "/conditions"], ["Referrals", "/referrals"], ["Blogs", "/blogs"], ["FAQ", "/faq"], ["Booking", "/booking"], ["Contact", "/contact"]];
  return (
    <footer className="relative overflow-hidden bg-navy text-white/75">
      <svg className="pointer-events-none absolute inset-x-0 top-0 h-24 w-full" viewBox="0 0 1440 96" preserveAspectRatio="none" aria-hidden>
        <path d="M0 40c240 40 480 40 720 10s480-40 720 0V0H0z" fill="#fff" />
      </svg>
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-brand/25 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-24 top-20 h-80 w-80 rounded-full bg-ocean/30 blur-3xl" aria-hidden />
      <div className="container-x relative grid gap-12 pb-12 pt-32 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-6">Evidence-based physiotherapy and multidisciplinary wellness care in Clarkson, Mississauga — for patients of all ages.</p>
          <SocialLinks social={s.social} boxed className="mt-6 gap-3" iconClass="h-4 w-4" />
        </div>
        <nav aria-label="Quick links">
          <h2 className="font-display text-base font-bold text-white">Quick Links</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">{quick.map(([l, h]) => <li key={h}><Link href={h} className="hover:text-brand-bright">{l}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Popular services">
          <h2 className="font-display text-base font-bold text-white">Popular Services</h2>
          <ul className="mt-5 space-y-2.5 text-sm">{services.slice(0, 7).map((x) => <li key={x.slug}><Link href={`/services/${x.slug}`} className="hover:text-brand-bright">{x.title}</Link></li>)}</ul>
        </nav>
        <div>
          <h2 className="font-display text-base font-bold text-white">Visit Us</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-bright" aria-hidden /><a href={s.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">{s.address.line1}, {s.address.city}, {s.address.region} {s.address.postal}</a></li>
            <li className="flex gap-3"><Phone className="h-4 w-4 shrink-0 text-brand-bright" aria-hidden /><a href={`tel:${s.phoneHref}`} className="hover:text-white">{s.phone}</a></li>
            <li className="flex gap-3"><Printer className="h-4 w-4 shrink-0 text-brand-bright" aria-hidden />Fax: {s.fax}</li>
            <li className="flex gap-3"><Mail className="h-4 w-4 shrink-0 text-brand-bright" aria-hidden /><a href={`mailto:${s.email}`} className="break-all hover:text-white">{s.email}</a></li>
            <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-bright" aria-hidden />
              <span>{s.hours.map((h) => <span key={h.day} className="flex justify-between gap-4"><span>{h.day.slice(0, 3)}</span><span>{h.closed ? "Closed" : `${h.open} – ${h.close}`}</span></span>)}</span>
            </li>
          </ul>
          <a href={s.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6"><CalendarCheck className="h-4 w-4" />Book Online</a>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 pb-24 text-xs sm:flex-row lg:pb-6">
          <p>© {new Date().getFullYear()} {s.siteName}. All rights reserved.</p>
          <div className="flex gap-5"><Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link><Link href="/sitemap.xml" className="hover:text-white">Sitemap</Link></div>
        </div>
      </div>
    </footer>
  );
}
