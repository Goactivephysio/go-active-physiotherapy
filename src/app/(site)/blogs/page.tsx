import Link from "next/link";
import { BlogCard, PageHero } from "@/components/ui";
import { getBlogs } from "@/lib/data";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({ title: "Health & Wellness Blog", description: "Physiotherapy tips, injury prevention advice and wellness guides from the Go Active Physiotherapy team in Mississauga.", path: "/blogs" });

const PER_PAGE = 9;

export default async function BlogsPage({ searchParams }: { searchParams: Promise<{ page?: string; category?: string }> }) {
  const sp = await searchParams;
  const all = await getBlogs();
  const cats = Array.from(new Set(all.map((b) => b.category).filter(Boolean)));
  const filtered = sp.category ? all.filter((b) => b.category === sp.category) : all;
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const page = Math.min(pages, Math.max(1, Number(sp.page) || 1));
  const items = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const href = (o: { page?: number; category?: string }) => {
    const q = new URLSearchParams();
    if (o.category) q.set("category", o.category);
    if (o.page && o.page > 1) q.set("page", String(o.page));
    return `/blogs${q.size ? `?${q}` : ""}`;
  };
  return (
    <>
      <PageHero eyebrow="Latest Blogs" title="Your Guide to Better Health & Wellness" text="Practical advice from our clinicians on staying active, preventing injury and recovering well." crumbs={[{ name: "Blogs" }]} />
      <section className="container-x section-y !pt-6">
        <nav aria-label="Blog categories" className="mb-10 flex flex-wrap gap-2">
          {[undefined, ...cats].map((c) => (
            <Link key={c ?? "all"} href={href({ category: c })} aria-current={sp.category === c ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${sp.category === c ? "bg-brand text-white" : "bg-mint text-brand hover:bg-brand hover:text-white"}`}>{c ?? "All"}</Link>
          ))}
        </nav>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{items.map((b, i) => <BlogCard key={b.slug} b={b} i={i} />)}</div>
        {pages > 1 && (
          <nav aria-label="Pagination" className="mt-12 flex justify-center gap-2">
            {Array.from({ length: pages }).map((_, i) => (
              <Link key={i} href={href({ page: i + 1, category: sp.category })} aria-current={page === i + 1 ? "page" : undefined}
                className={`flex h-11 w-11 items-center justify-center rounded-full font-semibold ${page === i + 1 ? "bg-navy text-white" : "bg-white text-navy shadow-sm hover:text-brand"}`}>{i + 1}</Link>
            ))}
          </nav>
        )}
      </section>
    </>
  );
}
