import Link from "next/link";
import { connectDB, hasDb } from "@/lib/db";
import { ContactEnquiry } from "@/lib/models";
import { resources } from "@/lib/resources";

async function stats() {
  if (!hasDb()) return null;
  try {
    await connectDB();
    const keys = ["services", "conditions", "practitioners", "blogs", "faqs", "testimonials"] as const;
    const counts = await Promise.all(keys.map(async (k) => {
      const m = resources[k].model;
      const [total, published] = await Promise.all([m.countDocuments(), m.countDocuments({ published: true })]);
      return { k, total, published };
    }));
    const [enq, newEnq, recent] = await Promise.all([
      ContactEnquiry.countDocuments(), ContactEnquiry.countDocuments({ status: "new" }),
      ContactEnquiry.find().sort({ createdAt: -1 }).limit(5).select("name service status createdAt").lean<{ _id: string; name: string; service?: string; status: string; createdAt: Date }[]>(),
    ]);
    return { counts, enq, newEnq, recent };
  } catch { return null; }
}

export default async function Dashboard() {
  const s = await stats();
  return (
    <div>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      {!s ? <p className="mt-6 text-sm">Statistics unavailable — check the database connection.</p> : (
        <>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link href="/admin/enquiries" className="rounded-2xl bg-grad-navy p-5 text-white"><p className="text-sm text-white/80">Enquiries</p><p className="mt-1 font-display text-3xl font-extrabold">{s.enq}</p><p className="text-xs text-brand-bright">{s.newEnq} new</p></Link>
            {s.counts.map((c) => (
              <Link key={c.k} href={`/admin/${c.k}`} className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-brand">
                <p className="text-sm capitalize">{c.k}</p><p className="mt-1 font-display text-3xl font-extrabold text-navy">{c.total}</p>
                <p className="text-xs">{c.published} published · {c.total - c.published} draft</p>
              </Link>
            ))}
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-bold">Recent enquiries</h2>
              <ul className="mt-4 divide-y">{s.recent.length === 0 ? <li className="py-3 text-sm">None yet.</li> : s.recent.map((e) => (
                <li key={String(e._id)} className="flex justify-between py-3 text-sm"><span className="font-semibold text-navy">{e.name}<span className="font-normal text-slate-500"> {e.service}</span></span><span className="capitalize">{e.status}</span></li>
              ))}</ul>
            </section>
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-bold">Quick actions</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {[["New blog post", "/admin/blogs"], ["Edit homepage hero", "/admin/settings"], ["Update hours", "/admin/settings"], ["Manage team", "/admin/practitioners"], ["Featured services", "/admin/services"], ["Add gallery photo", "/admin/gallery"]].map(([l, h]) => <Link key={l} href={h} className="btn-outline !px-4 !py-2 text-xs">{l}</Link>)}
              </div>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
