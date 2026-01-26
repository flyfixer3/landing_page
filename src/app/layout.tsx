import type { Metadata } from "next";
import "./globals.css";
import { SITE } from "@/lib/seo";
import Analytics from "@/components/Analytics";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Ganti Kaca Depan Mobil Bergaransi | Sentra Autoglass",
    template: "%s | Sentra Autoglass",
  },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE.url,
    title: "Ganti Kaca Depan Mobil Bergaransi | Sentra Autoglass",
    description: SITE.description,
    siteName: SITE.name,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Sentra Autoglass" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ganti Kaca Depan Mobil Bergaransi | Sentra Autoglass",
    description: SITE.description,
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        <Analytics />
        {children}
      </body>
    </html>
  );
}
