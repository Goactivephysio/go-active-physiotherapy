"use client";
import { useState } from "react";
import { Loader2, Lock } from "lucide-react";
import { Logo } from "@/components/Logo";

export default function LoginPage() {
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: fd.get("email"), password: fd.get("password") }) });
    const d = await res.json().catch(() => ({}));
    if (!res.ok) { setErr(d.error || "Login failed"); setBusy(false); return; }
    const next = new URLSearchParams(window.location.search).get("next");
    window.location.href = next && next.startsWith("/admin") ? next : "/admin";
  }
  return (
    <main className="flex min-h-screen items-center justify-center bg-grad-mint p-4">
      <form onSubmit={submit} className="card w-full max-w-md p-8">
        <Logo />
        <h1 className="mt-8 flex items-center gap-2 text-2xl font-bold"><Lock className="h-5 w-5 text-brand" />Admin sign in</h1>
        <div className="mt-6 space-y-4">
          <div><label htmlFor="email" className="label">Email</label><input id="email" name="email" type="email" required autoComplete="username" className="input" /></div>
          <div><label htmlFor="password" className="label">Password</label><input id="password" name="password" type="password" required autoComplete="current-password" className="input" /></div>
          {err && <p role="alert" className="text-sm font-medium text-red-600">{err}</p>}
          <button disabled={busy} className="btn-primary w-full">{busy && <Loader2 className="h-4 w-4 animate-spin" />}Sign in</button>
        </div>
      </form>
    </main>
  );
}
