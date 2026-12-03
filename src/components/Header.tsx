"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, ChevronDown, Clock, MapPin, Menu, Phone, X, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";
import { Icon } from "./Icon";
import { SocialLinks } from "./Social";

type Item = { slug: string; title: string; icon?: string; short?: string };
type Props = {
  services: Item[]; conditions: Item[]; logoUrl?: string;
  info: { phone: string; phoneHref: string; address: string; hours: string; bookingUrl: string; social: Record<string, string> };
};

const links = [
  { href: "/", label: "Home" }, { href: "/about", label: "About Us" }, { href: "/services", label: "Services", mega: "services" as const },
  { href: "/conditions", label: "Conditions", mega: "conditions" as const }, { href: "/faq", label: "FAQ" }, { href: "/blogs", label: "Blogs" },
  { href: "/our-team", label: "Our Team" }, { href: "/contact", label: "Contact" },
];

export function Header({ services, conditions, info, logoUrl }: Props) {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState<null | "services" | "conditions">(null);
  const [drawer, setDrawer] = useState(false);
  const [sub, setSub] = useState<string | null>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setDrawer(false); setMega(null); }, [path]);
  useEffect(() => { document.body.style.overflow = drawer ? "hidden" : ""; }, [drawer]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setMega(null); setDrawer(false); } };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, []);

  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  const megaItems = mega === "services" ? services : conditions.slice(0, 15);

  return (
    <header className="sticky top-0 z-50">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-navy">Skip to content</a>
      {/* Top info bar */}
      <div className={`overflow-hidden bg-navy text-white/85 transition-all duration-300 ${scrolled ? "max-h-0" : "max-h-12"}`}>
        <div className="container-x flex h-10 items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-5">
            <span className="hidden items-center gap-1.5 md:flex"><MapPin className="h-3.5 w-3.5 text-brand-bright" aria-hidden />{info.address}</span>
            <a href={`tel:${info.phoneHref}`} className="flex items-center gap-1.5 hover:text-white"><Phone className="h-3.5 w-3.5 text-brand-bright" aria-hidden />{info.phone}</a>
            <span className="hidden items-center gap-1.5 sm:flex"><Clock className="h-3.5 w-3.5 text-brand-bright" aria-hidden />{info.hours}</span>
          </div>
          <SocialLinks social={info.social} className="gap-3" iconClass="h-3.5 w-3.5" />
        </div>
      </div>

      {/* Main nav */}
      <div className={`border-b transition-all duration-300 ${scrolled ? "border-slate-200/80 bg-white/90 shadow-soft backdrop-blur-xl" : "border-transparent bg-white"}`} onMouseLeave={() => setMega(null)}>
        <div className={`container-x flex items-center justify-between gap-6 transition-all duration-300 ${scrolled ? "h-16" : "h-20"}`}>
          <Link href="/" aria-label="Go Active Physiotherapy — home"><Logo compact={scrolled} logoUrl={logoUrl} /></Link>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {links.map((l) => (
                <li key={l.href} onMouseEnter={() => setMega(l.mega ?? null)}>
                  {l.mega ? (
                    <div className="flex items-center">
                      <Link href={l.href} className={`relative px-3 py-2 text-sm font-semibold transition-colors hover:text-brand ${active(l.href) ? "text-brand" : "text-navy"}`}>{l.label}</Link>
                      <button aria-label={`${l.label} menu`} aria-expanded={mega === l.mega} onClick={() => setMega(mega === l.mega ? null : l.mega!)} className="-ml-2 p-1 text-navy hover:text-brand">
                        <ChevronDown className={`h-4 w-4 transition-transform ${mega === l.mega ? "rotate-180" : ""}`} aria-hidden />
                      </button>
                    </div>
                  ) : (
                    <Link href={l.href} className={`relative px-3 py-2 text-sm font-semibold transition-colors hover:text-brand ${active(l.href) ? "text-brand" : "text-navy"}`}>
                      {l.label}
                      {active(l.href) && <motion.span layoutId="nav-underline" className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand" />}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <a href={info.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary hidden sm:inline-flex"><CalendarCheck className="h-4 w-4" aria-hidden />Book an Appointment</a>
            <button className="rounded-xl p-2.5 text-navy hover:bg-mint lg:hidden" onClick={() => setDrawer(true)} aria-label="Open menu" aria-expanded={drawer}><Menu className="h-6 w-6" /></button>
          </div>
        </div>

        {/* Mega menu */}
        <AnimatePresence mode="wait" initial={false}>
          {mega && (
            <motion.div key={mega} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.06 } }} transition={{ duration: 0.16 }}
              className="absolute inset-x-0 top-full hidden border-t border-slate-100 bg-white shadow-lift lg:block">
              <div className="container-x grid grid-cols-[1fr_280px] gap-8 py-8">
                <ul className="grid grid-cols-3 gap-1">
                  {megaItems.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/${mega}/${s.slug}`} className="group flex items-start gap-3 rounded-2xl p-3 transition hover:bg-mint">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint text-brand transition group-hover:bg-white"><Icon name={s.icon} className="h-5 w-5" /></span>
                        <span><span className="block text-sm font-semibold text-navy group-hover:text-brand">{s.title}</span>
                          {s.short && <span className="mt-0.5 line-clamp-1 block text-xs">{s.short}</span>}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col justify-between rounded-3xl bg-grad-navy p-6 text-white">
                  <div><p className="font-display text-lg font-bold">{mega === "services" ? "Not sure what you need?" : "Don't see your condition?"}</p>
                    <p className="mt-2 text-sm text-white/80">Our team will assess you and recommend the right care.</p></div>
                  <div className="mt-6 space-y-2">
                    <Link href={`/${mega}`} className="flex items-center gap-2 text-sm font-semibold text-brand-bright">View all {mega}<ArrowRight className="h-4 w-4" /></Link>
                    <a href={info.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-white w-full">Book Now</a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {drawer && (
          <>
            <motion.div className="fixed inset-0 z-[55] bg-navy/50 backdrop-blur-sm lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} />
            <motion.aside role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-y-0 right-0 z-[56] flex w-[88%] max-w-sm flex-col bg-white shadow-2xl lg:hidden"
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 30, stiffness: 280 }}>
              <div className="flex items-center justify-between border-b p-4"><Logo compact logoUrl={logoUrl} /><button onClick={() => setDrawer(false)} aria-label="Close menu" className="rounded-xl p-2 hover:bg-mint"><X className="h-6 w-6 text-navy" /></button></div>
              <nav aria-label="Mobile" className="flex-1 overflow-y-auto p-4">
                <ul className="space-y-1">
                  {links.map((l) => (
                    <li key={l.href}>
                      <div className="flex items-center">
                        <Link href={l.href} className={`flex-1 rounded-xl px-4 py-3 font-semibold ${active(l.href) ? "bg-mint text-brand" : "text-navy"}`}>{l.label}</Link>
                        {l.mega && <button onClick={() => setSub(sub === l.mega ? null : l.mega!)} aria-expanded={sub === l.mega} aria-label={`Expand ${l.label}`} className="p-3"><ChevronDown className={`h-5 w-5 text-navy transition-transform ${sub === l.mega ? "rotate-180" : ""}`} /></button>}
                      </div>
                      <AnimatePresence initial={false}>
                        {l.mega && sub === l.mega && (
                          <motion.ul initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden pl-4">
                            {(l.mega === "services" ? services : conditions.slice(0, 12)).map((s) => (
                              <li key={s.slug}><Link href={`/${l.mega}/${s.slug}`} className="block rounded-lg px-4 py-2 text-sm hover:text-brand">{s.title}</Link></li>
                            ))}
                            <li><Link href={l.href} className="block px-4 py-2 text-sm font-semibold text-brand">View all</Link></li>
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="space-y-3 border-t p-4">
                <a href={info.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary w-full"><CalendarCheck className="h-4 w-4" />Book an Appointment</a>
                <a href={`tel:${info.phoneHref}`} className="btn-outline w-full"><Phone className="h-4 w-4" />{info.phone}</a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
