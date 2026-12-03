import type { DetailPenawaran } from "./kontak";

// Isi kartu di beranda yang paling sering diminta berubah. Ubah datanya di sini, jangan
// menyalin markup kartu di app/(site)/page.tsx.

/** Empat kartu "Produk industri" di beranda. Gambar dari public/assets/img/barang/. */
export const produkUnggulan: {
  judul: string;
  deskripsi: string;
  gambar: string;
  alt: string;
  penawaran: DetailPenawaran;
}[] = [
  {
    judul: "Standard parts",
    deskripsi: "Komponen listrik dan kontrol: circuit breaker, kontaktor, relay, push button, sensor, dan HMI.",
    gambar: "/assets/img/barang/schneider.jpg",
    alt: "MCCB Schneider Electric",
    penawaran: { quote: "Standard parts (komponen listrik & kontrol)", kategori: "Pengadaan Produk / Suku Cadang" },
  },
  {
    judul: "Hand & power tools",
    deskripsi: "Perkakas tangan, cordless power tools, dan toolkit untuk workshop serta lini perakitan.",
    gambar: "/assets/img/barang/makita.jpg",
    alt: "Blower cordless Makita dengan baterai dan charger",
    penawaran: { quote: "Hand & power tools", kategori: "Pengadaan Produk / Suku Cadang" },
  },
  {
    judul: "Pneumatik, valve & pompa",
    deskripsi: "Silinder, valve, pompa hidrolik, filter udara, dan komponen sistem perpipaan.",
    gambar: "/assets/img/barang/festo.jpg",
    alt: "Silinder pneumatik Festo",
    penawaran: { quote: "Pneumatik, valve & pompa", kategori: "Pengadaan Produk / Suku Cadang" },
  },
  {
    judul: "Custom parts",
    deskripsi: "Part custom presisi, dies, punch tooling, dan komponen mekanikal sesuai gambar Anda.",
    gambar: "/assets/img/barang/baut-titanium.jpg",
    alt: "Baut titanium M14 custom",
    penawaran: { quote: "Custom parts sesuai gambar", kategori: "Machining & Fabrikasi Custom" },
  },
];

export type Testimoni = { kutipan: string; nama: string; jabatan: string; perusahaan: string };

/**
 * Bagian "Kata klien". Testimoni pertama tampil besar, sisanya di grid tiga kolom.
 *
 * BELUM DIKONFIRMASI. Nama dan kutipannya berasal dari draf Stitch, sedangkan perusahaannya
 * nyata. Notulen rapat 18 November 2026 poin 5: tim Pak Tommy meninjau ulang testimoni ini
 * dan melengkapinya dengan foto atau video serah terima. Ganti atau hapus entri di sini
 * begitu hasil tinjauan itu datang, dan jangan menambah testimoni bernama tanpa izin klien.
 */
export const testimoni: Testimoni[] = [
  {
    kutipan: "Tingkat misposisi berkurang drastis dan setup time menjadi jauh lebih cepat sejak menggunakan jig buatan Arasi.",
    nama: "Bambang Haryanto",
    jabatan: "Production Engineering Manager",
    perusahaan: "PT Shin Heung Indonesia",
  },
  {
    kutipan: "Solusi jig nesting dari Arasi presisi dan konsisten memenuhi standar inspeksi CMM kami.",
    nama: "Hendra Setiawan",
    jabatan: "Plant Manager",
    perusahaan: "Precision Tools Service, Inc.",
  },
  {
    kutipan: "Pengerjaan cepat, dan tim engineering Arasi responsif datang langsung ke pabrik saat asesmen dan trial fitting.",
    nama: "Rian Wijaya",
    jabatan: "Tooling & Maintenance Specialist",
    perusahaan: "PT Indonesia Epson Industry",
  },
  {
    kutipan: "Integrasi pneumatic clamping dan safety interlock membuat proses operasi jauh lebih aman bagi operator lini.",
    nama: "Siti Aminah",
    jabatan: "Production Head",
    perusahaan: "PT KAO Indonesia",
  },
];
