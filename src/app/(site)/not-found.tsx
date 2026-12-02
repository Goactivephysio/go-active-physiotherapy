import Link from "next/link";
import { LogoMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <LogoMark className="h-20 w-20" />
      <h1 className="mt-6 text-5xl font-extrabold">Page not found</h1>
      <p className="mt-4 max-w-md text-lg">The page you&apos;re looking for may have moved. Let&apos;s get you moving in the right direction.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/" className="btn-primary">Back to Home</Link><Link href="/services" className="btn-outline">Our Services</Link></div>
    </section>
  );
}
