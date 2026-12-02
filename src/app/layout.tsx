import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "sonner";
import { SITE_URL } from "@/lib/site";
import { getSettings } from "@/lib/data";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], weight: ["600", "700", "800"], display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: s.seo.defaultTitle, template: "%s | Go Active Physiotherapy" },
    description: s.seo.defaultDescription,
    openGraph: { siteName: s.siteName, locale: "en_CA", type: "website", images: s.seo.ogImage ? [{ url: s.seo.ogImage }] : undefined },
    icons: { icon: [{ url: "/images/favicon.png", type: "image/png" }, { url: "/icon.svg", type: "image/svg+xml" }], apple: "/images/favicon.png" },
  };
}

export const viewport: Viewport = { themeColor: "#258C38" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen antialiased">
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
