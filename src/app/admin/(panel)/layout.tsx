import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/auth";
import { hasDb } from "@/lib/db";
import { LogoMark } from "@/components/Logo";
import { LogoutButton } from "@/components/admin/LogoutButton";
import { RESOURCES } from "@/components/admin/config";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  const nav = [["Dashboard", "/admin"], ["Enquiries", "/admin/enquiries"], ["Settings", "/admin/settings"], ...Object.values(RESOURCES).map((r) => [r.label, `/admin/${r.key}`])];
  return (
    <div className="min-h-screen bg-offwhite lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="bg-navy p-5 text-white/80 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto">
        <Link href="/admin" className="flex items-center gap-2 font-display font-bold text-white"><LogoMark className="h-8 w-8" />Go Active Admin</Link>
        <nav className="mt-8 flex gap-1 overflow-x-auto lg:flex-col">
          {nav.map(([l, h]) => <Link key={h} href={h} className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium hover:bg-white/10 hover:text-white">{l}</Link>)}
        </nav>
        <div className="mt-8 space-y-2 border-t border-white/10 pt-5 text-xs">
          <p className="truncate">{admin.email}</p>
          <Link href="/" target="_blank" className="block hover:text-white">View website ↗</Link>
          <LogoutButton />
        </div>
      </aside>
      <div className="p-5 md:p-8">
        {!hasDb() && <p className="mb-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">MONGODB_URI is not configured — the public site is showing built-in content and admin changes cannot be saved.</p>}
        {children}
      </div>
    </div>
  );
}
