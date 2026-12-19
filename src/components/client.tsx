"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Image, { type ImageProps } from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { ArrowUp, ChevronDown, ChevronLeft, ChevronRight, Pause, Play, Star, Quote, CalendarCheck, Phone, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { LogoMark } from "./Logo";
import { Turnstile, TURNSTILE_SITE_KEY, type TurnstileHandle } from "./Turnstile";

/* ---------- Reveal on scroll ---------- */
type Dir = "up" | "left" | "right" | "none";
export function Reveal({ children, dir = "up", delay = 0, className, as = "div" }: { children: ReactNode; dir?: Dir; delay?: number; className?: string; as?: "div" | "li" }) {
  const reduce = useReducedMotion();
  const off = { up: { y: 28 }, left: { x: -36 }, right: { x: 36 }, none: {} }[dir];
  const M = as === "li" ? motion.li : motion.div;
  return (
    <M className={className} initial={reduce ? false : { opacity: 0, ...off }} whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </M>
  );
}

/* ---------- Image with graceful fallback ---------- */
export function SafeImage({ src, alt, className, ...rest }: Omit<ImageProps, "src"> & { src?: string }) {
  const [err, setErr] = useState(!src);
  if (err) {
    return (
      <div role="img" aria-label={alt} className={`flex items-center justify-center bg-grad-green ${className ?? ""} ${rest.fill ? "absolute inset-0" : ""}`}>
        <LogoMark mono className="h-1/3 max-h-24 w-1/3 max-w-24 text-white/40" />
      </div>
    );
  }
  return <Image src={src!} alt={alt} className={className} onError={() => setErr(true)} {...rest} />;
}

/* ---------- Accordion ---------- */
export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className={`rounded-2xl border bg-white transition-colors ${isOpen ? "border-brand/30 shadow-soft" : "border-slate-200"}`}>
            <h3 className="text-base">
              <button type="button" aria-expanded={isOpen} aria-controls={`faq-${i}`} id={`faq-b-${i}`} onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left font-semibold text-navy focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/20">
                {it.q}
                <ChevronDown className={`h-5 w-5 shrink-0 text-brand transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} aria-hidden />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div id={`faq-${i}`} role="region" aria-labelledby={`faq-b-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                  <p className="px-5 pb-5 leading-7">{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Testimonials carousel ---------- */
type T = { name: string; text: string; rating: number; source: string; date: string };
export function Testimonials({ items, reviewsUrl }: { items: T[]; reviewsUrl: string }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const n = items.length;
  useEffect(() => {
    if (paused || reduce || n < 2) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 6000);
    return () => clearInterval(t);
  }, [paused, reduce, n]);
  if (!n) return null;
  const visible = [0, 1, 2].map((k) => items[(i + k) % n]).slice(0, Math.min(3, n));
  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-roledescription="carousel" aria-label="Patient reviews">
      <div className="grid gap-5 md:grid-cols-3" aria-live={paused ? "polite" : "off"}>
        {visible.map((t, k) => (
          <motion.figure key={`${t.name}-${i}-${k}`} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: k * 0.08 }}
            className={`card relative flex flex-col p-7 ${k > 0 ? "hidden md:flex" : ""}`}>
            <Quote className="absolute right-6 top-6 h-10 w-10 text-mint" aria-hidden />
            <div className="flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
              {Array.from({ length: t.rating }).map((_, s) => <Star key={s} className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden />)}
            </div>
            <blockquote className="mt-4 flex-1 text-[1.05rem] leading-7 text-navy">&ldquo;{t.text}&rdquo;</blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-grad-green font-bold text-white">{t.name[0].toUpperCase()}</span>
              <span><span className="block font-semibold text-navy">{t.name}</span><span className="text-xs">via {t.source}</span></span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
      <div className="mt-8 flex items-center justify-center gap-3">
        <button className="rounded-full border border-slate-200 bg-white p-2.5 text-navy hover:border-brand hover:text-brand" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous review"><ChevronLeft className="h-5 w-5" /></button>
        <button className="rounded-full border border-slate-200 bg-white p-2.5 text-navy hover:border-brand hover:text-brand" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play autoplay" : "Pause autoplay"}>{paused ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}</button>
        <button className="rounded-full border border-slate-200 bg-white p-2.5 text-navy hover:border-brand hover:text-brand" onClick={() => setI((i + 1) % n)} aria-label="Next review"><ChevronRight className="h-5 w-5" /></button>
        <a href={reviewsUrl} target="_blank" rel="noopener noreferrer" className="ml-2 text-sm font-semibold text-brand underline-offset-4 hover:underline">Read all Google reviews</a>
      </div>
    </div>
  );
}

/* ---------- Scroll progress, back to top, mobile CTA ---------- */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-grad-green" aria-hidden />;
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"
      className={`fixed bottom-24 right-5 z-40 rounded-full bg-navy p-3 text-white shadow-lift transition-all duration-300 hover:bg-brand lg:bottom-8 ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}>
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}

export function MobileBookingBar({ bookingUrl, phoneHref }: { bookingUrl: string; phoneHref: string }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-slate-200 bg-white/95 p-3 backdrop-blur lg:hidden">
      <a href={`tel:${phoneHref}`} className="btn-outline flex-1 !px-3"><Phone className="h-4 w-4" />Call</a>
      <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary flex-[2] !px-3"><CalendarCheck className="h-4 w-4" />Book an Appointment</a>
    </div>
  );
}

/* ---------- Contact form ---------- */
export function ContactForm({ services }: { services: string[] }) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [errors, setErrors] = useState<string | null>(null);
  const started = useRef(0);
  const captcha = useRef<TurnstileHandle>(null);
  const [token, setToken] = useState("");
  useEffect(() => { started.current = Date.now(); }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (TURNSTILE_SITE_KEY && !token) { setErrors("Please complete the verification check."); return; }
    const fd = new FormData(e.currentTarget);
    const body = { ...Object.fromEntries(fd), consent: fd.get("consent") === "on", startedAt: started.current, turnstileToken: token };
    setState("sending"); setErrors(null);
    try {
      const res = await fetch("/api/enquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setState("done"); toast.success("Thanks! We'll be in touch shortly.");
    } catch (err) {
      setState("idle"); setErrors((err as Error).message); toast.error((err as Error).message); captcha.current?.reset();
    }
  }

  if (state === "done") {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl bg-mint p-10 text-center" role="status">
        <CheckCircle2 className="h-14 w-14 text-brand" aria-hidden />
        <h3 className="mt-4 text-2xl font-bold">Message received</h3>
        <p className="mt-2 max-w-sm">Thank you for reaching out. A member of our team will contact you soon. For urgent questions, please call the clinic.</p>
      </div>
    );
  }
  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2" noValidate={false}>
      <div><label htmlFor="cf-name" className="label">Full name *</label><input id="cf-name" name="name" required minLength={2} maxLength={120} autoComplete="name" className="input" /></div>
      <div><label htmlFor="cf-email" className="label">Email *</label><input id="cf-email" name="email" type="email" required maxLength={200} autoComplete="email" className="input" /></div>
      <div><label htmlFor="cf-phone" className="label">Phone</label><input id="cf-phone" name="phone" type="tel" maxLength={40} autoComplete="tel" className="input" /></div>
      <div><label htmlFor="cf-service" className="label">Service of interest</label>
        <select id="cf-service" name="service" className="input" defaultValue=""><option value="">Select a service</option>{services.map((s) => <option key={s}>{s}</option>)}<option>Other / not sure</option></select>
      </div>
      <div className="sm:col-span-2"><label htmlFor="cf-msg" className="label">General enquiry</label>
        <textarea id="cf-msg" name="message" rows={4} maxLength={2000} className="input resize-y" placeholder="How can we help? Please don't include detailed medical information." />
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <label className="flex items-start gap-3 text-sm sm:col-span-2">
        <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 accent-[#258C38]" />
        <span>I agree to be contacted about my enquiry and have read the <a href="/privacy-policy" className="font-semibold text-brand underline">privacy policy</a>. *</span>
      </label>
      <Turnstile ref={captcha} onToken={setToken} className="sm:col-span-2" />
      {errors && <p className="text-sm font-medium text-red-600 sm:col-span-2" role="alert">{errors}</p>}
      <button type="submit" disabled={state === "sending"} className="btn-primary sm:col-span-2 sm:justify-self-start">
        {state === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" />Sending…</> : "Send Enquiry"}
      </button>
    </form>
  );
}
