import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { URL_FONT_IKON } from "@/lib/ikon";
import { GAMBAR_BAGIKAN, site } from "@/lib/site";
import "./globals.css";

// Diunduh saat build dan disajikan dari domain sendiri: stylesheet Google Fonts-nya dulu menahan
// render (Lighthouse 28 Desember 2026: 800 ms bersama font ikon).
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

// Layout akar cuma kerangka <html>/<body>. Header, footer, dan judul situs ada di
// app/(site)/layout.tsx supaya /studio tidak ikut memakainya.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  openGraph: { type: "website", siteName: site.name, locale: "id_ID", images: [GAMBAR_BAGIKAN] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#001F4B",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior wajib sejak Next 16: tanpa ini `scroll-behavior: smooth` di
    // arasi.css ikut dipakai saat Next menggulir sendiri (pindah halaman), sehingga
    // halaman baru bisa berhenti di tengah, bukan di paling atas.
    <html lang="id" className={inter.variable} data-scroll-behavior="smooth">
      <head>
        {/* Material Symbols tidak tersedia lewat next/font. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href={URL_FONT_IKON} rel="stylesheet" />
      </head>
      <body className="min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
