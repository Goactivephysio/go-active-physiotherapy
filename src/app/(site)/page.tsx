import Link from "next/link";
import { ArrowRight, BadgeCheck, CalendarCheck, ClipboardList, HeartHandshake, Layers, MousePointerClick, ShieldCheck, Smile, Stethoscope, Timer, Users, Route } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Accordion, Reveal, SafeImage, Testimonials } from "@/components/client";
import { BlogCard, ConditionCard, CtaBanner, JsonLd, PractitionerCard, SectionHeading, ServiceCard } from "@/components/ui";
import { ContactBlock } from "@/components/ContactBlock";
import { getBlogs, getConditions, getFaqs, getPractitioners, getServices, getSettings, getTestimonials } from "@/lib/data";

export default async function Home() {
  const [s, services, conditions, team, testimonials, faqs, blogs] = await Promise.all([
    getSettings(), getServices(), getConditions(), getPractitioners(), getTestimonials(), getFaqs(), getBlogs(),
  ]);
  const featuredConditions = conditions.filter((c) => c.featured).slice(0, 8);
  const trust = [
    { icon: ShieldCheck, t: "Evidence-Based Care" }, { icon: Smile, t: "Friendly & Supportive Staff" },
    { icon: Timer, t: "Short Wait Times" }, { icon: MousePointerClick, t: "Easy Online Booking" },
  ];
  const why = [
    { icon: BadgeCheck, t: "Evidence-Based Treatments", d: "Care guided by current research and clinical best practice." },
    { icon: ClipboardList, t: "Personalized Treatment Plans", d: "Every plan is built around your assessment, goals and lifestyle." },
    { icon: HeartHandshake, t: "Friendly & Supportive Professionals", d: "A welcoming team that takes time to listen and explain." },
    { icon: Layers, t: "Multidisciplinary Care", d: "Physiotherapy, chiropractic, massage, acupuncture and more under one roof." },
    { icon: CalendarCheck, t: "Convenient Online Booking", d: "Book 24/7 online, with evening and Saturday hours." },
    { icon: Users, t: "Patient-Focused Approach", d: "Education and support so you feel confident in your recovery." },
  ];
  const journey = [
    { icon: CalendarCheck, t: "Book Your Appointment", d: "Book online in a few clicks or call our front desk." },
    { icon: Stethoscope, t: "Initial Assessment", d: "We listen, assess how you move, and explain what we find." },
    { icon: ClipboardList, t: "Personalized Treatment Plan", d: "Together we set goals and a plan that fits your life." },
    { icon: Route, t: "Recovery & Ongoing Support", d: "We track progress and equip you to stay active long-term." },
  ];

  return (
    <>
      <Hero lines={s.hero.titleLines} text={s.hero.text} primary={s.hero.primaryCta} secondary={s.hero.secondaryCta} image={s.hero.image} bookingUrl={s.bookingUrl} rating={s.showGoogleRating ? s.googleRating : undefined} />

      {/* Trust bar */}
      <div className="container-x relative z-10 -mt-16 lg:-mt-20">
        <Reveal>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-slate-100 shadow-lift lg:grid-cols-4">
            {trust.map(({ icon: I, t }) => (
              <li key={t} className="flex flex-col items-center gap-3 bg-white px-4 py-6 text-center sm:flex-row sm:justify-center sm:text-left">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-mint text-brand"><I className="h-5 w-5" aria-hidden /></span>
                <span className="text-sm font-bold text-navy">{t}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* Services */}
      <section className="container-x section-y">
        <SectionHeading eyebrow="Our Services" title="Comprehensive Care for Your Movement & Well-Being" text="Discover personalized treatments designed to support recovery, improve mobility, manage discomfort, and enhance overall well-being."
          action={<Link href="/services" className="btn-outline shrink-0">All Services<ArrowRight className="h-4 w-4" /></Link>} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{services.filter((x) => x.featured).slice(0, 8).map((x, i) => <ServiceCard key={x.slug} s={x} i={i} />)}</div>
      </section>

      {/* About */}
      <section className="relative overflow-hidden bg-offwhite section-y">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal dir="left" className="relative">
            <div className="absolute -left-6 -top-6 h-40 w-40 rounded-[2rem] bg-grad-green opacity-80" aria-hidden />
            <div className="absolute -bottom-6 -right-6 h-32 w-32 rounded-full border-[10px] border-ocean/20" aria-hidden />
            <div className="relative aspect-[7/5] overflow-hidden rounded-[2rem] shadow-lift">
              <SafeImage src={s.about.image} alt="Inside the Go Active Physiotherapy clinic in Clarkson, Mississauga" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <Reveal dir="right">
            <p className="eyebrow">About Us</p>
            <h2 className="h-section mt-3">{s.about.heading}</h2>
            <p className="mt-5 text-lg leading-8">{s.about.text}</p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {["Located in Clarkson, near Clarkson GO", "Direct billing to many insurers", "MVA & WSIB rehabilitation", "Evening & Saturday hours"].map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-sm font-semibold text-navy"><BadgeCheck className="h-5 w-5 text-brand" aria-hidden />{t}</li>
              ))}
            </ul>
            <Link href="/about" className="btn-primary mt-8">Learn More About Us<ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
      </section>

      {/* Why choose us */}
      <section className="container-x section-y">
        <SectionHeading center eyebrow="Why Choose Us" title="Expert Care. Personal Attention. Better Movement." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {why.map(({ icon: I, t, d }, i) => (
            <Reveal key={t} delay={(i % 3) * 0.08}>
              <div className="group relative h-full rounded-3xl bg-gradient-to-br from-slate-100 to-slate-100 p-px transition-all duration-500 hover:from-brand-bright hover:to-ocean">
                <div className="h-full rounded-[calc(1.5rem-1px)] bg-white p-7">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-grad-green text-white shadow-lg shadow-brand/20 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"><I className="h-6 w-6" aria-hidden /></span>
                  <h3 className="mt-5 text-lg font-bold">{t}</h3>
                  <p className="mt-2 text-sm leading-6">{d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Conditions */}
      <section className="bg-grad-mint section-y">
        <div className="container-x">
          <SectionHeading eyebrow="Conditions We Treat" title="Helping You Get Back to What You Love" text="We help with a wide range of musculoskeletal and movement-related conditions."
            action={<Link href="/conditions" className="btn-primary shrink-0">View All Conditions<ArrowRight className="h-4 w-4" /></Link>} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{featuredConditions.map((c, i) => <ConditionCard key={c.slug} c={c} i={i} />)}</div>
        </div>
      </section>

      {/* Journey */}
      <section className="container-x section-y">
        <SectionHeading center eyebrow="How It Works" title="Your Recovery Journey Starts Here" text="A clear, supportive path from your first visit to feeling like yourself again." />
        <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <span className="absolute left-[12%] right-[12%] top-10 hidden h-0.5 bg-gradient-to-r from-brand-bright via-ocean to-brand lg:block" aria-hidden />
          {journey.map(({ icon: I, t, d }, i) => (
            <Reveal as="li" key={t} delay={i * 0.12} className="relative flex h-full flex-col items-center text-center">
              <>
                <span className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-lift ring-8 ring-mint">
                  <I className="h-8 w-8 text-brand" aria-hidden />
                  <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">{i + 1}</span>
                </span>
                <h3 className="mt-6 text-lg font-bold">{t}</h3>
                <p className="mt-2 max-w-xs text-sm leading-6">{d}</p>
              </>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="bg-offwhite section-y">
          <div className="container-x">
            <SectionHeading center eyebrow="What Our Patients Say" title="Trusted by Our Community" text={s.showGoogleRating ? `Rated ${s.googleRating} out of 5 on Google by patients in Mississauga.` : undefined} />
            <Testimonials items={testimonials} reviewsUrl={s.googleReviewsUrl} />
          </div>
        </section>
      )}

      {/* Team */}
      <section className="container-x section-y">
        <SectionHeading eyebrow="Our Team" title="Experienced Professionals Who Truly Care" text="A compassionate team committed to helping you move better, feel better and live a more active life."
          action={<Link href="/our-team" className="btn-outline shrink-0">Meet Our Team<ArrowRight className="h-4 w-4" /></Link>} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{team.slice(0, 3).map((p, i) => <PractitionerCard key={p.slug} p={p} i={i} bookingUrl={s.bookingUrl} />)}</div>
      </section>

      <CtaBanner bookingUrl={s.bookingUrl} phone={s.phone} phoneHref={s.phoneHref} />

      {/* FAQ + Blogs */}
      <section className="bg-offwhite section-y">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="eyebrow">FAQ</p>
            <h2 className="h-section mt-3">Frequently Asked Questions</h2>
            <p className="mt-4 text-lg leading-8">Quick answers about referrals, booking, insurance and what we treat.</p>
            <Link href="/faq" className="btn-outline mt-7">View All FAQs<ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
          <Accordion items={faqs.slice(0, 6)} />
        </div>
        <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.slice(0, 6).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      </section>

      <section className="container-x section-y">
        <SectionHeading eyebrow="Latest Blogs" title="Your Guide to Better Health & Wellness" action={<Link href="/blogs" className="btn-outline shrink-0">View All Blogs<ArrowRight className="h-4 w-4" /></Link>} />
        <div className="grid gap-6 md:grid-cols-3">{blogs.slice(0, 3).map((b, i) => <BlogCard key={b.slug} b={b} i={i} />)}</div>
      </section>

      <section className="bg-grad-mint section-y" id="contact">
        <div className="container-x">
          <SectionHeading center eyebrow="Contact & Location" title="Visit Our Clarkson Clinic" text={s.address.note} />
          <ContactBlock s={s} services={services.map((x) => x.title)} />
        </div>
      </section>
    </>
  );
}
