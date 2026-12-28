import type { Metadata } from "next";
import KontakSection from "@/components/KontakSection";
import KatalogProduk from "@/components/KatalogProduk";
import Gambar from "@/components/Gambar";

export const metadata: Metadata = {
  title: "Produk Industri",
  description: "Pengadaan komponen listrik, pneumatik, hidrolik, transmisi, pelumas, perkakas, dan custom part untuk kebutuhan produksi dan perawatan pabrik.",
  alternates: { canonical: "/produk" },
};

export default function Produk() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <h1 className="h-display">Produk industri</h1>
          <p className="lede">Komponen, suku cadang, alat ukur, dan perlengkapan untuk kebutuhan produksi dan perawatan pabrik. Belum ada di daftar? Kirim nomor part atau spesifikasinya, kami bantu carikan.</p>
        </div>
      </section>
      <section className="py-12 border-b border-[#E6EAF0]" aria-labelledby="brandsupport-judul">
        <div className="wrap">
          <h2 id="brandsupport-judul" className="text-center text-sm font-bold text-[#001F4B]">Brand yang kami dukung</h2>
          <p className="body-sm text-center mt-1 mb-6">Pengadaan produk dan suku cadang dari brand berikut.</p>
          <div className="marquee">
            <div className="marquee-track">
              <div className="marquee-item">
                <Gambar src="/assets/img/brands/mitsubishi-electric.png" alt="Mitsubishi Electric" sizes="152px" />
              </div>
              <div className="marquee-item">
                <Gambar src="/assets/img/brands/shell.png" alt="Shell" sizes="152px" />
              </div>
              <div className="marquee-item">
                <Gambar src="/assets/img/brands/rexroth.png" alt="Bosch Rexroth" sizes="152px" />
              </div>
              <div className="marquee-item">
                <Gambar src="/assets/img/brands/misumi.png" alt="MISUMI" sizes="152px" />
              </div>
              <div className="marquee-item">
                <Gambar src="/assets/img/brands/schneider-electric.png" alt="Schneider Electric" sizes="152px" />
              </div>
              <div className="marquee-item">
                <Gambar src="/assets/img/brands/fanuc.png" alt="FANUC" sizes="152px" />
              </div>
              <div className="marquee-item">
                <Gambar src="/assets/img/brands/jembo.png" alt="Jembo" sizes="152px" />
              </div>
              <div className="marquee-item">
                <Gambar src="/assets/img/brands/bosch.png" alt="Bosch" sizes="152px" />
              </div>
              <div className="marquee-item">
                <Gambar src="/assets/img/brands/abb.png" alt="ABB" sizes="152px" />
              </div>
              <div className="marquee-item">
                <Gambar src="/assets/img/brands/makita.png" alt="Makita" sizes="152px" />
              </div>
              <div className="marquee-item">
                <Gambar src="/assets/img/brands/smc.png" alt="SMC" sizes="152px" />
              </div>
              <div className="marquee-item">
                <Gambar src="/assets/img/brands/rotex.png" alt="Rotex" sizes="152px" />
              </div>
              <div className="marquee-item">
                <Gambar src="/assets/img/brands/nafco.png" alt="Nafco" sizes="152px" />
              </div>
              <div className="marquee-item">
                <Gambar src="/assets/img/brands/festo.png" alt="Festo" sizes="152px" />
              </div>
              <div className="marquee-item">
                <Gambar src="/assets/img/brands/shigatsu.png" alt="Shigatsu" sizes="152px" />
              </div>
              <div className="marquee-item">
                <Gambar src="/assets/img/brands/suiden.png" alt="Suiden" sizes="152px" />
              </div>
              <div className="marquee-item">
                <Gambar src="/assets/img/brands/trusco.png" alt="Trusco" sizes="152px" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <Gambar src="/assets/img/brands/mitsubishi-electric.png" alt="" sizes="152px" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <Gambar src="/assets/img/brands/shell.png" alt="" sizes="152px" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <Gambar src="/assets/img/brands/rexroth.png" alt="" sizes="152px" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <Gambar src="/assets/img/brands/misumi.png" alt="" sizes="152px" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <Gambar src="/assets/img/brands/schneider-electric.png" alt="" sizes="152px" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <Gambar src="/assets/img/brands/fanuc.png" alt="" sizes="152px" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <Gambar src="/assets/img/brands/jembo.png" alt="" sizes="152px" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <Gambar src="/assets/img/brands/bosch.png" alt="" sizes="152px" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <Gambar src="/assets/img/brands/abb.png" alt="" sizes="152px" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <Gambar src="/assets/img/brands/makita.png" alt="" sizes="152px" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <Gambar src="/assets/img/brands/smc.png" alt="" sizes="152px" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <Gambar src="/assets/img/brands/rotex.png" alt="" sizes="152px" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <Gambar src="/assets/img/brands/nafco.png" alt="" sizes="152px" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <Gambar src="/assets/img/brands/festo.png" alt="" sizes="152px" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <Gambar src="/assets/img/brands/shigatsu.png" alt="" sizes="152px" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <Gambar src="/assets/img/brands/suiden.png" alt="" sizes="152px" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <Gambar src="/assets/img/brands/trusco.png" alt="" sizes="152px" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <KatalogProduk />
      <KontakSection />
    </>
  );
}
