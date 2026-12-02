"use client";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type TargetAndTransition } from "framer-motion";
import { ArrowRight, CalendarCheck, Star } from "lucide-react";
import { SafeImage } from "./client";

type Props = { lines: string[]; text: string; primary: string; secondary: string; image: string; bookingUrl: string; rating?: string };

export function Hero({ lines, text, primary, secondary, image, bookingUrl, rating }: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 70]);
  const ease = [0.22, 1, 0.36, 1] as const;
  const init = (d: TargetAndTransition) => (reduce ? false : d);

  return (
    <section ref={ref} className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top_left,#edf7ef_0%,#fff_45%,#eaf6fb_100%)]">
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 animate-float rounded-full bg-brand-bright/25 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute right-1/3 top-10 h-56 w-56 animate-float rounded-full bg-ocean/20 blur-3xl [animation-delay:-4s]" aria-hidden />
      <div className="container-x relative grid items-center gap-12 pb-28 pt-10 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:pb-36">
        <div>
          <motion.p initial={init({ opacity: 0, y: 12 })} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="eyebrow">Physiotherapy in Clarkson, Mississauga</motion.p>
          <h1 className="h-display mt-5">
            {lines.map((l, i) => (
              <span key={i} className="block overflow-hidden pb-1">
                <motion.span className={`block ${i === lines.length - 1 ? "text-gradient" : ""}`} initial={init({ y: "105%" })} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.1 + i * 0.12, ease }}>{l}</motion.span>
              </span>
            ))}
          </h1>
          <motion.svg initial={init({ pathLength: 0, opacity: 0 })} animate={{ pathLength: 1, opacity: 1 }} viewBox="0 0 220 14" className="mt-1 h-3 w-48" aria-hidden>
            <motion.path d="M2 10C60 2 150 2 218 8" stroke="#70BF44" strokeWidth="4" fill="none" strokeLinecap="round" initial={init({ pathLength: 0 })} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.7 }} />
          </motion.svg>
          <motion.p initial={init({ opacity: 0 })} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.55 }} className="mt-6 max-w-xl text-lg leading-8">{text}</motion.p>
          <div className="mt-9 flex flex-wrap gap-3">
            {[0, 1].map((k) => (
              <motion.div key={k} initial={init({ opacity: 0, y: 16 })} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.7 + k * 0.1 }}>
                {k === 0
                  ? <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary !px-7 !py-4 text-base"><CalendarCheck className="h-5 w-5" aria-hidden />{primary}<ArrowRight className="h-4 w-4" aria-hidden /></a>
                  : <Link href="/services" className="btn-outline !px-7 !py-4 text-base">{secondary}</Link>}
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div initial={init({ opacity: 0, x: 60 })} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.2, ease }} className="relative">
          <div className="absolute -inset-4 rounded-[3rem] bg-grad-green opacity-20 blur-2xl" aria-hidden />
          <motion.div style={{ y }} className="relative aspect-[5/4] overflow-hidden rounded-[2.5rem] rounded-tl-[6rem] shadow-lift ring-8 ring-white">
            <SafeImage src={image} alt="Physiotherapist guiding a patient through a rehabilitation exercise at Go Active Physiotherapy" fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-[78%_center]" />
            <div className="absolute inset-0 bg-gradient-to-tr from-navy/20 via-transparent to-transparent" aria-hidden />
          </motion.div>
          {rating && (
            <motion.div initial={init({ opacity: 0, y: 20 })} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-lift sm:-left-6">
              <span className="font-display text-3xl font-extrabold text-navy">{rating}</span>
              <span><span className="flex">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden />)}</span><span className="text-xs font-medium">Google rating</span></span>
            </motion.div>
          )}
        </motion.div>
      </div>
      <svg className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full" viewBox="0 0 1440 96" preserveAspectRatio="none" aria-hidden>
        <path d="M0 60c240-40 520-50 760-10s460 30 680-20v66H0z" fill="#70BF44" opacity=".12" />
        <path d="M0 80c260-36 540-30 800-6s420 10 640-24v46H0z" fill="#fff" />
      </svg>
    </section>
  );
}
