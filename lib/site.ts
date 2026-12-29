// Identitas dan kontak resmi, dipakai header, footer, form kontak, dan metadata.
export const site = {
  name: "PT Arasi Nusantara Perkasa",
  // Domain final tanpa garis miring di akhir: basis URL absolut untuk sitemap, robots, dan og.
  url: "https://arasinusa.co.id",
  description:
    "PT Arasi Nusantara Perkasa: jig & fixture, machining, fabrikasi, integrasi otomasi, dan pengadaan barang industri untuk pabrik di Cikarang dan sekitarnya.",
  email: "admin@arasinusa.co.id",
  phone: "(021) 897 74919",
  phoneHref: "tel:+622189774919",
  kantor: "Ruko Lafenza Villa Mutiara Cikarang 1 Blok R4 No. 36, Cikarang Selatan, Kab. Bekasi",
  workshop: "Kp. Nambo RT 011/RW 008, Sukasejati, Cikarang Selatan, Kab. Bekasi",
  // Format internasional tanpa "+" untuk wa.me, misalnya "6281234567890". Masih menunggu
  // dari client: selama kosong, tombol WhatsApp melayang dan baris "Chat WhatsApp" di
  // /hubungi disembunyikan, supaya pengunjung tidak diarahkan ke nomor yang salah.
  whatsapp: "",
};

/**
 * Pratinjau saat link dibagikan (WhatsApp, LinkedIn) untuk halaman yang tidak punya gambar
 * sendiri. JPEG 1200x630 karena sebagian aplikasi tidak membaca WebP.
 */
export const GAMBAR_BAGIKAN = { url: "/assets/bagikan.jpg", width: 1200, height: 630, alt: site.name };

export function waLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const nav = [
  { href: "/", label: "Beranda" },
  { href: "/solusi-industri", label: "Solusi Industri" },
  { href: "/portofolio", label: "Portofolio Proyek" },
  { href: "/produk", label: "Produk Industri" },
  { href: "/artikel", label: "Artikel" },
  { href: "/tentang-kami", label: "Tentang Kami" },
] as const;

export const solusiSub = [
  { href: "/solusi-industri#jig-fixture", label: "Jig & Fixture Custom" },
  { href: "/solusi-industri#otomasi-robotik", label: "Otomasi & Integrasi Robotik" },
  { href: "/solusi-industri#machining-fabrikasi", label: "Machining & Fabrikasi Custom" },
  { href: "/solusi-industri#conveyor-modifikasi", label: "Conveyor & Modifikasi Fasilitas" },
] as const;

// Pilihan "Jenis kebutuhan" di form kontak. Tombol "Minta penawaran", kotak layanan di
// /hubungi, dan link ?kebutuhan=... memilih salah satu nilai ini.
export const kebutuhan = [
  "Jig & Fixture Custom",
  "Otomasi & Integrasi Robotik",
  "Machining & Fabrikasi Custom",
  "Conveyor & Modifikasi Fasilitas",
  "Pengadaan Produk / Suku Cadang",
  "Lainnya",
] as const;
