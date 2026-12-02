import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarCheck, CalendarDays, ChevronRight, Phone } from "lucide-react";
import { Icon } from "./Icon";
import { Reveal, SafeImage } from "./client";
import { SITE_URL } from "@/lib/site";
import type { BlogDoc, ConditionDoc, PractitionerDoc, ServiceDoc } from "@/lib/types";

export const formatDate = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" });

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function SectionHeading({ eyebrow, title, text, center, light, action }: { eyebrow?: string; title: string; text?: string; center?: boolean; light?: boolean; action?: React.ReactNode }) {
  return (
    <Reveal className={`mb-12 flex flex-col gap-6 ${center ? "items-center text-center" : "lg:flex-row lg:items-end lg:justify-between"}`}>
      <div className={center ? "max-w-3xl" : "max-w-2xl"}>
        {eyebrow && <p className={`eyebrow ${light ? "!text-brand-bright" : ""}`}>{eyebrow}</p>}
        <h2 className={`h-section mt-3 ${light ? "!text-white" : ""}`}>{title}</h2>
        {text && <p className={`mt-4 text-lg leading-8 ${light ? "text-white/80" : ""}`}>{text}</p>}
      </div>
      {action}
    </Reveal>
  );
}

export function PageHero({ title, text, crumbs, eyebrow, children }: { title: string; text?: string; eyebrow?: string; crumbs: { name: string; href?: string }[]; children?: React.ReactNode }) {
  const all = [{ name: "Home", href: "/" }, ...crumbs];
  return (
    <section className="relative overflow-hidden bg-grad-mint pb-16 pt-12 md:pb-24 md:pt-16">
      <div className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 animate-float rounded-full bg-brand-bright/20 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-ocean/15 blur-3xl" aria-hidden />
      <svg className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full" viewBox="0 0 1440 64" preserveAspectRatio="none" aria-hidden><path d="M0 64V30c300 30 600 34 900 10s400-20 540-10v34z" fill="#fff" /></svg>
      <div className="container-x relative">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm">
            {all.map((c, i) => (
              <li key={i} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden />}
                {c.href && i < all.length - 1 ? <Link href={c.href} className="hover:text-brand">{c.name}</Link> : <span aria-current="page" className="font-semibold text-navy">{c.name}</span>}
              </li>
            ))}
          </ol>
        </nav>
        <Reveal>
          {eyebrow && <p className="eyebrow mt-8">{eyebrow}</p>}
          <h1 className="mt-4 max-w-4xl text-[clamp(2.2rem,5vw,3.75rem)] font-extrabold leading-[1.08]">{title}</h1>
          {text && <p className="mt-5 max-w-2xl text-lg leading-8">{text}</p>}
          {children}
        </Reveal>
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, ...(c.href ? { item: SITE_URL + c.href } : {}) })) }} />
    </section>
  );
}

export function ServiceCard({ s, i = 0 }: { s: Pick<ServiceDoc, "slug" | "title" | "icon" | "short"> & { image?: string }; i?: number }) {
  return (
    <Reveal delay={(i % 4) * 0.07} className="h-full">
      <Link href={`/services/${s.slug}`} className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-soft transition duration-300 hover:-translate-y-1.5 hover:border-brand/20 hover:shadow-lift">
        {s.image ? (
          <div className="relative aspect-[4/3] overflow-hidden bg-mint">
            <SafeImage src={s.image} alt={`${s.title} at Go Active Physiotherapy`} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-transparent" aria-hidden />
          </div>
        ) : null}
        <div className="relative flex flex-1 flex-col p-6">
          <span className={`relative flex h-14 w-14 items-center justify-center rounded-2xl bg-mint text-brand shadow-soft ring-4 ring-white transition duration-300 group-hover:bg-grad-green group-hover:text-white ${s.image ? "-mt-13" : ""}`}><Icon name={s.icon} className="h-7 w-7" /></span>
          <h3 className="relative mt-5 text-lg font-bold">{s.title}</h3>
          <p className="relative mt-2 flex-1 text-sm leading-6">{s.short}</p>
          <span className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">Learn More<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
        </div>
      </Link>
    </Reveal>
  );
}

export function ConditionCard({ c, i = 0 }: { c: Pick<ConditionDoc, "slug" | "name" | "icon" | "image" | "summary">; i?: number }) {
  return (
    <Reveal delay={(i % 4) * 0.07} className="h-full">
      <Link href={`/conditions/${c.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-navy shadow-soft">
        <SafeImage src={c.image} alt={`${c.name} treatment in Mississauga`} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-110" />
        <span className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" aria-hidden />
        <span className="absolute inset-x-0 bottom-0 p-5 text-white">
          <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur"><Icon name={c.icon} className="h-5 w-5" /></span>
          <span className="block font-display text-xl font-bold">{c.name}</span>
          <span className="mt-2 flex max-h-0 items-center gap-1 overflow-hidden text-sm font-semibold text-brand-bright opacity-0 transition-all duration-300 group-hover:max-h-8 group-hover:opacity-100 group-focus-visible:max-h-8 group-focus-visible:opacity-100">Learn More<ArrowUpRight className="h-4 w-4" /></span>
        </span>
      </Link>
    </Reveal>
  );
}

export function PractitionerCard({ p, i = 0, bookingUrl }: { p: PractitionerDoc; i?: number; bookingUrl: string }) {
  return (
    <Reveal delay={i * 0.08} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
        <div className="relative aspect-[4/5] overflow-hidden bg-mint">
          {p.photo ? <SafeImage src={p.photo} alt={`${p.name}, ${p.designation}`} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover object-top transition duration-700 group-hover:scale-105" />
            : <div className="flex h-full items-center justify-center bg-grad-green font-display text-6xl font-extrabold text-white/90" aria-hidden>{p.name.split(" ").map((w) => w[0]).join("")}</div>}
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-xl font-bold">{p.name}{p.credentials ? `, ${p.credentials}` : ""}</h3>
          <p className="mt-1 text-sm font-semibold text-brand">{p.designation}</p>
          <p className="mt-3 flex-1 text-sm leading-6">{p.short}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href={`/our-team/${p.slug}`} className="btn-outline !px-4 !py-2 text-xs">View Profile</Link>
            <a href={p.bookingUrl || bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary !px-4 !py-2 text-xs">Book</a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function BlogCard({ b, i = 0 }: { b: BlogDoc; i?: number }) {
  return (
    <Reveal delay={(i % 3) * 0.08} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
        <Link href={`/blogs/${b.slug}`} className="relative block aspect-[3/2] overflow-hidden" tabIndex={-1} aria-hidden>
          <SafeImage src={b.image} alt="" fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-brand">{b.category}</span>
        </Link>
        <div className="flex flex-1 flex-col p-6">
          <p className="flex items-center gap-1.5 text-xs"><CalendarDays className="h-3.5 w-3.5" aria-hidden /><time dateTime={b.publishedAt}>{formatDate(b.publishedAt)}</time></p>
          <h3 className="mt-3 text-lg font-bold leading-snug"><Link href={`/blogs/${b.slug}`} className="hover:text-brand">{b.title}</Link></h3>
          <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6">{b.excerpt}</p>
          <Link href={`/blogs/${b.slug}`} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand" aria-label={`Read more: ${b.title}`}>Read More<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden /></Link>
        </div>
      </article>
    </Reveal>
  );
}

export function CtaBanner({ bookingUrl, phone, phoneHref, title = "Ready to Feel Better?", text = "Take the first step toward improved movement, recovery, and overall well-being." }: { bookingUrl: string; phone: string; phoneHref: string; title?: string; text?: string }) {
  return (
    <section className="container-x section-y !pt-0">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(120deg,#258c38,#70bf44,#128ead,#258c38)] animate-drift px-8 py-14 text-white md:px-16 md:py-20">
          <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-20" viewBox="0 0 800 300" preserveAspectRatio="none" aria-hidden>
            <path d="M0 220C150 160 300 260 450 200S700 120 800 160" stroke="#fff" strokeWidth="2" fill="none" />
            <path d="M0 250C180 200 320 290 480 230S720 160 800 200" stroke="#fff" strokeWidth="1.5" fill="none" />
            <path d="M0 190C160 120 280 230 440 170S690 80 800 120" stroke="#fff" strokeWidth="1" fill="none" />
          </svg>
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="h-section !text-white">{title}</h2>
              <p className="mt-4 text-lg text-white/90">{text}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-white !px-7 !py-4"><CalendarCheck className="h-5 w-5 text-brand" />Book an Appointment</a>
              <a href={`tel:${phoneHref}`} className="btn border-2 border-white/60 !px-7 !py-4 text-white hover:bg-white/10"><Phone className="h-5 w-5" />Call {phone}</a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((t) => (
        <li key={t} className="flex gap-3 rounded-2xl bg-offwhite p-4 text-sm leading-6 text-navy">
          <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-white" aria-hidden><svg viewBox="0 0 12 12" className="h-3 w-3"><path d="M2.5 6.5l2.2 2.2L9.5 3.8" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" /></svg></span>
          {t}
        </li>
      ))}
    </ul>
  );
}
