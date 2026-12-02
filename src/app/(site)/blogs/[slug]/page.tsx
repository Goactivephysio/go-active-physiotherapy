import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CalendarDays, UserRound } from "lucide-react";
import { SafeImage } from "@/components/client";
import { BlogCard, CtaBanner, JsonLd, PageHero, formatDate } from "@/components/ui";
import { getBlog, getBlogs, getSettings } from "@/lib/data";
import { SITE_URL, pageMeta } from "@/lib/site";

type P = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getBlogs()).map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const b = await getBlog((await params).slug);
  if (!b) return {};
  const m = pageMeta({ title: b.metaTitle || b.title, description: b.metaDescription || b.excerpt, path: `/blogs/${b.slug}`, image: b.image || undefined });
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: b.publishedAt } };
}

export default async function BlogPost({ params }: P) {
  const { slug } = await params;
  const [b, all, s] = await Promise.all([getBlog(slug), getBlogs(), getSettings()]);
  if (!b) notFound();
  const related = all.filter((x) => x.slug !== b.slug && x.category === b.category).concat(all.filter((x) => x.slug !== b.slug && x.category !== b.category)).slice(0, 3);
  return (
    <>
      <PageHero eyebrow={b.category} title={b.title} crumbs={[{ name: "Blogs", href: "/blogs" }, { name: b.title }]}>
        <p className="mt-6 flex flex-wrap items-center gap-5 text-sm">
          <span className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-brand" aria-hidden /><time dateTime={b.publishedAt}>{formatDate(b.publishedAt)}</time></span>
          <span className="flex items-center gap-1.5"><UserRound className="h-4 w-4 text-brand" aria-hidden />{b.author}</span>
        </p>
      </PageHero>
      <article className="container-x max-w-4xl pb-20">
        {b.image && <div className="relative mb-12 aspect-[16/9] overflow-hidden rounded-[2rem] shadow-lift"><SafeImage src={b.image} alt={b.title} fill priority sizes="(min-width:1024px) 900px, 100vw" className="object-cover" /></div>}
        <div className="prose-ga" dangerouslySetInnerHTML={{ __html: b.content }} />
        <p className="mt-10 rounded-2xl bg-sky p-5 text-sm">This article is for general information and isn&apos;t a substitute for an individual assessment. Please book with a practitioner for advice specific to you.</p>
      </article>
      {related.length > 0 && (
        <section className="bg-offwhite section-y">
          <div className="container-x"><h2 className="h-section mb-10">Keep reading</h2><div className="grid gap-6 md:grid-cols-3">{related.map((r, i) => <BlogCard key={r.slug} b={r} i={i} />)}</div></div>
        </section>
      )}
      <CtaBanner bookingUrl={s.bookingUrl} phone={s.phone} phoneHref={s.phoneHref} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: b.title, description: b.excerpt, image: b.image || undefined, datePublished: b.publishedAt, author: { "@type": "Organization", name: b.author }, publisher: { "@id": `${SITE_URL}/#clinic` }, mainEntityOfPage: `${SITE_URL}/blogs/${b.slug}` }} />
    </>
  );
}
