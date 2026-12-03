import type { Metadata } from "next";
import KontakSection from "@/components/KontakSection";
import DaftarProyek from "@/components/DaftarProyek";

export const metadata: Metadata = {
  title: "Portofolio Proyek",
  description: "Proyek jig & fixture, fabrikasi, otomasi, dan modifikasi fasilitas yang dikerjakan PT Arasi Nusantara Perkasa untuk pabrik klien.",
  alternates: { canonical: "/portofolio" },
};

export default function Portofolio() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <h1 className="h-display">Portofolio proyek</h1>
          <p className="lede">Jig dan fixture, fabrikasi peralatan, integrasi otomasi, serta modifikasi fasilitas yang sudah kami kerjakan untuk pabrik klien.</p>
        </div>
      </section>
      <DaftarProyek />
      <section className="section bg-paper-2" aria-labelledby="alur-judul">
        <div className="wrap">
          <div className="section-head">
            <h2 id="alur-judul" className="h-section">Alur pengerjaan</h2>
            <p className="lede">Setiap proyek melewati empat tahap yang sama, dari kebutuhan di lini sampai alat berjalan di pabrik Anda.</p>
          </div>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            <li className="border-t-[3px] border-[#001F4B] pt-5">
              <span className="block text-sm font-bold text-[#CC0000]">Tahap 1</span>
              <h3 className="h-card mt-1">Kebutuhan produksi</h3>
              <p className="body-sm mt-2">Mempelajari kondisi lini, target cycle time, masalah defect, dan toleransi yang diminta.</p>
            </li>
            <li className="border-t-[3px] border-[#001F4B] pt-5">
              <span className="block text-sm font-bold text-[#CC0000]">Tahap 2</span>
              <h3 className="h-card mt-1">Lingkup pekerjaan</h3>
              <p className="body-sm mt-2">Konsep desain 3D, pemilihan material, dan estimasi waktu pengerjaan.</p>
            </li>
            <li className="border-t-[3px] border-[#001F4B] pt-5">
              <span className="block text-sm font-bold text-[#CC0000]">Tahap 3</span>
              <h3 className="h-card mt-1">Dokumentasi</h3>
              <p className="body-sm mt-2">Gambar kerja, laporan inspeksi dimensi, wiring diagram, dan panduan operasional.</p>
            </li>
            <li className="border-t-[3px] border-[#001F4B] pt-5">
              <span className="block text-sm font-bold text-[#CC0000]">Tahap 4</span>
              <h3 className="h-card mt-1">Fungsi alat / sistem</h3>
              <p className="body-sm mt-2">Uji fungsi di workshop, lalu instalasi dan trial di pabrik klien sampai berjalan stabil.</p>
            </li>
          </ol>
          <a className="btn btn-primary mt-12" href="#kontak">Diskusikan proyek serupa</a>
        </div>
      </section>
      <KontakSection />
    </>
  );
}
