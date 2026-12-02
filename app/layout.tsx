import type { Metadata, Viewport } from "next";
import { site } from "@/lib/site";
import "./globals.css";

// Layout akar cuma kerangka <html>/<body>. Header, footer, dan judul situs ada di
// app/(site)/layout.tsx supaya /studio tidak ikut memakainya.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  openGraph: { type: "website", siteName: site.name, locale: "id_ID" },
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
    <html lang="id" data-scroll-behavior="smooth">
      <head>
        {/* Inter dan ikon Material Symbols dari Google Fonts, sama seperti situs lama.
            Material Symbols tidak tersedia lewat next/font. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
