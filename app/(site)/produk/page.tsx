import type { Metadata } from "next";
import KontakSection from "@/components/KontakSection";
import KatalogProduk from "@/components/KatalogProduk";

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
                <img src="/assets/img/brands/mitsubishi-electric.png" alt="Mitsubishi Electric" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/brands/shell.png" alt="Shell" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/brands/rexroth.png" alt="Bosch Rexroth" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/brands/misumi.png" alt="MISUMI" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/brands/schneider-electric.png" alt="Schneider Electric" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/brands/fanuc.png" alt="FANUC" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/brands/jembo.png" alt="Jembo" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/brands/bosch.png" alt="Bosch" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/brands/abb.png" alt="ABB" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/brands/makita.png" alt="Makita" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/brands/smc.png" alt="SMC" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/brands/rotex.png" alt="Rotex" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/brands/nafco.png" alt="Nafco" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/brands/festo.png" alt="Festo" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/brands/shigatsu.png" alt="Shigatsu" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/brands/suiden.png" alt="Suiden" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/brands/trusco.png" alt="Trusco" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/brands/mitsubishi-electric.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/brands/shell.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/brands/rexroth.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/brands/misumi.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/brands/schneider-electric.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/brands/fanuc.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/brands/jembo.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/brands/bosch.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/brands/abb.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/brands/makita.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/brands/smc.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/brands/rotex.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/brands/nafco.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/brands/festo.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/brands/shigatsu.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/brands/suiden.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/brands/trusco.png" alt="" />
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
