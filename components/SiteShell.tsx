import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WhatsAppFloat from "@/components/WhatsAppFloat";

// Kerangka halaman situs: header, footer, dan tombol WhatsApp. Dipasang di app/(site)/layout.tsx
// dan app/not-found.tsx, bukan di layout akar, supaya /studio tidak ikut memakainya.
export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-white focus:px-4 focus:py-2 focus:rounded-md focus:shadow"
      >
        Langsung ke konten
      </a>
      <Header />
      <main id="konten" className="flex-grow">
        {children}
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
