import type { Metadata } from "next";
import Link from "next/link";
import KontakSection from "@/components/KontakSection";
import QuoteLink from "@/components/QuoteLink";
import Slider from "@/components/Slider";
import ToolsCarousel from "@/components/ToolsCarousel";

export const metadata: Metadata = {
  title: { absolute: "PT Arasi Nusantara Perkasa | Engineering, Machining, Fabrikasi & General Supply Cikarang" },
  description: "PT Arasi Nusantara Perkasa: jig & fixture, machining, fabrikasi, integrasi otomasi, dan pengadaan barang industri untuk pabrik di Cikarang dan sekitarnya.",
};

export default function Beranda() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#00122E] text-white">
        <img src="/assets/img/hero-pabrik.jpg" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#00122E]/55 via-[#001F4B]/50 to-[#00122E]/85" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(0,18,46,.55),transparent_70%)]" />
        <div className="wrap py-20 md:py-28 lg:py-32 text-center [text-shadow:0_2px_14px_rgba(0,18,46,.55)]">
          <h1 className="h-display !text-white max-w-4xl mx-auto">
            PT Arasi Nusantara Perkasa
            <br />
            <span className="text-[#C9D3E3]">Industrial Solutions &amp; Systems</span>
          </h1>
          <p className="mt-6 text-base md:text-lg font-semibold text-white">Engineering · Machining · Precision Tools · Fabrication · General Supply</p>
          <p className="mt-4 text-base md:text-lg leading-relaxed text-[#C9D3E3] max-w-2xl mx-auto">ARASI mendukung kebutuhan manufaktur melalui pengadaan komponen dan perlengkapan industri, perancangan dan pembuatan peralatan produksi, serta integrasi sistem otomasi sesuai kebutuhan operasional pabrik.</p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link className="btn btn-primary w-full sm:w-auto sm:min-w-[13rem]" href="/hubungi">Diskusikan Proyek</Link>
            <Link className="btn btn-light w-full sm:w-auto sm:min-w-[13rem]" href="/portofolio">Lihat Portofolio</Link>
          </div>
        </div>
      </section>
      <section className="py-10 border-b border-[#E6EAF0]" aria-labelledby="mitra-judul">
        <h2 id="mitra-judul" className="text-center text-sm font-bold text-[#001F4B] mb-6">Dipercaya oleh perusahaan manufaktur</h2>
        <div className="wrap">
          <div className="marquee">
            <div className="marquee-track">
              <div className="marquee-item">
                <img src="/assets/img/partners/shc.png" alt="PT Shin Heung Indonesia" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/partners/pts.png" alt="Precision Tools Service, Inc." />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/partners/kao.png" alt="PT KAO Indonesia" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/partners/lg.png" alt="LG Electronics Indonesia" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/partners/taci.png" alt="TACI" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/partners/ion.png" alt="ION Mobility" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/partners/stechoq.png" alt="Stechoq" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/partners/sugity.png" alt="PT Sugity Creatives" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/partners/epson.png" alt="PT Indonesia Epson Industry" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/partners/arata-hideki.png" alt="Arata Hideki Indonesia" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/partners/comtrust.png" alt="Comtrust Arunika Nusantara" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/partners/duaka.png" alt="PT Duaka Sekawan Sentramukti" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/partners/de.png" alt="DE" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/partners/herso.png" alt="Herso" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/partners/diageo.png" alt="Diageo" />
              </div>
              <div className="marquee-item">
                <img src="/assets/img/partners/sf-express.png" alt="SF Express" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/partners/shc.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/partners/pts.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/partners/kao.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/partners/lg.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/partners/taci.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/partners/ion.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/partners/stechoq.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/partners/sugity.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/partners/epson.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/partners/arata-hideki.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/partners/comtrust.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/partners/duaka.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/partners/de.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/partners/herso.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/partners/diageo.png" alt="" />
              </div>
              <div className="marquee-item" aria-hidden="true">
                <img src="/assets/img/partners/sf-express.png" alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="usaha-judul">
        <div className="wrap">
          <div className="section-head">
            <h2 id="usaha-judul" className="h-section">Our Business</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Link className="biz-card group bg-[#E6F0FA] border border-[#B9D5F2] text-[#001F4B]" href="/produk">
              <div>
                <p className="biz-tag">
                  <span className="biz-dot bg-[#001F4B]" />
                  Industrial Supply
                </p>
                <h3 className="biz-title">Goods Trading Provider</h3>
                <p className="biz-body text-[#3F4654]">Penyediaan komponen, suku cadang, alat pelindung kerja, instrumen pengujian dan pengukuran, serta perlengkapan operasional industri.</p>
              </div>
              <span className="biz-link border-[#001F4B]/15">
                Lihat Produk Industri
                <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
              </span>
            </Link>
            <Link className="biz-card group bg-[#001F4B] text-white" href="/solusi-industri#machining-fabrikasi">
              <div>
                <p className="biz-tag text-[#C9D3E3]">
                  <span className="biz-dot bg-[#FF3B3B]" />
                  Precision Tooling &amp; Fabrication
                </p>
                <h3 className="biz-title">Tools &amp; Fabrication</h3>
                <p className="biz-body text-[#DCE3EE]">
                  Perancangan dan pembuatan{" "}
                  <em>precision tools</em>
                  , jig, fixture, serta peralatan untuk mendukung proses perakitan dan pemindahan material.
                </p>
              </div>
              <span className="biz-link border-white/20">
                Lihat Layanan Fabrikasi
                <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
              </span>
            </Link>
            <Link className="biz-card group bg-[#CC0000] text-white" href="/solusi-industri#otomasi-robotik">
              <div>
                <p className="biz-tag text-white">
                  <span className="biz-dot bg-white" />
                  Industrial Automation
                </p>
                <h3 className="biz-title">System Integrator &amp; Automation Solution</h3>
                <p className="biz-body text-white">Rekayasa dan integrasi mesin, sistem, proses, serta data sesuai kebutuhan otomasi di lini produksi.</p>
              </div>
              <span className="biz-link border-white/25">
                Lihat Solusi Otomasi
                <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
              </span>
            </Link>
          </div>
        </div>
      </section>
      <section id="fasilitas" className="section bg-paper-2" aria-labelledby="fasilitas-judul">
        <div className="wrap">
          <div className="section-head">
            <h2 id="fasilitas-judul" className="h-section">Fasilitas mesin</h2>
            <p className="lede">Mesin di workshop Cikarang Selatan yang dipakai untuk machining part, jig, dan dies.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 m-compact">
            <article className="card flex flex-col">
              <div className="media contain ratio-4-3">
                <img src="/assets/img/real/mc-ycm-vmc.jpg" alt="Vertical machining center YCM MV106A" loading="lazy" />
              </div>
              <div className="card-pad flex-1 border-t border-[#E6EAF0]">
                <h3 className="font-bold text-[#001F4B]">Vertical machining center YCM MV106A BT40</h3>
                <p className="body-sm mt-2">Meja 1.120 × 600 mm · spindle 10.000 rpm</p>
              </div>
            </article>
            <article className="card flex flex-col">
              <div className="media contain ratio-4-3">
                <img src="/assets/img/real/mc-doosan.jpg" alt="CNC milling Doosan DNM 500" loading="lazy" />
              </div>
              <div className="card-pad flex-1 border-t border-[#E6EAF0]">
                <h3 className="font-bold text-[#001F4B]">CNC milling Doosan DNM 500</h3>
                <p className="body-sm mt-2">Meja 500 × 1.000 mm</p>
              </div>
            </article>
            <article className="card flex flex-col">
              <div className="media contain ratio-4-3">
                <img src="/assets/img/real/mc-hwaeon.jpg" alt="CNC milling Hwa Eon" loading="lazy" />
              </div>
              <div className="card-pad flex-1 border-t border-[#E6EAF0]">
                <h3 className="font-bold text-[#001F4B]">CNC milling Hwa Eon</h3>
                <p className="body-sm mt-2">Meja 700 × 1.500 mm</p>
              </div>
            </article>
            <article className="card flex flex-col">
              <div className="media contain ratio-4-3">
                <img src="/assets/img/real/mc-wirecut.jpg" alt="Wire-cut EDM Mitsubishi Electric BA-8" loading="lazy" />
              </div>
              <div className="card-pad flex-1 border-t border-[#E6EAF0]">
                <h3 className="font-bold text-[#001F4B]">Wire-cut EDM Mitsubishi Electric BA-8</h3>
                <p className="body-sm mt-2">Benda kerja maks. 500 kg · meja 540 × 430 mm · X320 Y250 Z220 mm</p>
              </div>
            </article>
            <article className="card flex flex-col">
              <div className="media contain ratio-4-3">
                <img src="/assets/img/real/mc-edm.jpg" alt="EDM JS EB606N ZNC" loading="lazy" />
              </div>
              <div className="card-pad flex-1 border-t border-[#E6EAF0]">
                <h3 className="font-bold text-[#001F4B]">EDM JS EB606N ZNC</h3>
                <p className="body-sm mt-2">Meja 700 × 400 mm · beban meja 1.500 kg · elektroda maks. 100 kg · X400 Y300 mm</p>
              </div>
            </article>
            <article className="card flex flex-col">
              <div className="media contain ratio-4-3">
                <img src="/assets/img/real/mc-milling.jpg" alt="Milling machine standard SM5" loading="lazy" />
              </div>
              <div className="card-pad flex-1 border-t border-[#E6EAF0]">
                <h3 className="font-bold text-[#001F4B]">Milling machine SM5</h3>
                <p className="body-sm mt-2">Meja 1.270 × 254 mm · travel 780 × 410 × 450 mm</p>
              </div>
            </article>
            <article className="card flex flex-col">
              <div className="media contain ratio-4-3">
                <img src="/assets/img/real/mc-lathe.jpg" alt="Mesin bubut" loading="lazy" />
              </div>
              <div className="card-pad flex-1 border-t border-[#E6EAF0]">
                <h3 className="font-bold text-[#001F4B]">Mesin bubut</h3>
                <p className="body-sm mt-2">Meja kerja 530 × 1.100 mm</p>
              </div>
            </article>
            <article className="card flex flex-col">
              <div className="media contain ratio-4-3">
                <img src="/assets/img/real/mc-grinder.jpg" alt="Surface grinder Equiptop ESG-JA1224" loading="lazy" />
              </div>
              <div className="card-pad flex-1 border-t border-[#E6EAF0]">
                <h3 className="font-bold text-[#001F4B]">Surface grinder Equiptop ESG-JA1224</h3>
                <p className="body-sm mt-2">Penggerindaan permukaan presisi</p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="otomasi-judul">
        <div className="wrap">
          <div className="section-head-row">
            <div className="section-head">
              <h2 id="otomasi-judul" className="h-section">Proyek otomasi</h2>
              <p className="lede">Sistem yang sudah kami rancang dan pasang di lini produksi klien.</p>
            </div>
            <Link className="link-arrow" href="/portofolio">
              Semua proyek
              <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
            </Link>
          </div>
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="card card-hover lg:col-span-7 flex flex-col">
              <Slider id="agv" className="ratio-16-10" />
              <Link className="card-pad block" href="/portofolio#agv">
                <h3 className="h-card !text-2xl">AGV System</h3>
                <p className="body mt-3">Kendaraan berpemandu otomatis untuk memindahkan material antararea, mendukung keselamatan kerja, dan menjaga kelancaran alur produksi.</p>
              </Link>
            </div>
            <div className="lg:col-span-5 grid gap-6">
              <div className="card card-hover grid sm:grid-cols-5">
                <Slider id="robot-painting" className="sm:col-span-2 ratio-4-3 sm:aspect-auto sm:h-full" />
                <Link className="card-pad sm:col-span-3 block" href="/portofolio#robot-painting">
                  <h3 className="h-card">Robot Painting Integrated System</h3>
                  <p className="body-sm mt-2">Sistem robot pengecatan terintegrasi untuk menjaga konsistensi hasil, meningkatkan efisiensi proses, dan mendukung kestabilan produksi.</p>
                </Link>
              </div>
              <div className="card card-hover grid sm:grid-cols-5">
                <Slider id="pick-to-light" className="sm:col-span-2 ratio-4-3 sm:aspect-auto sm:h-full" />
                <Link className="card-pad sm:col-span-3 block" href="/portofolio#pick-to-light">
                  <h3 className="h-card">Pick To Light System</h3>
                  <p className="body-sm mt-2">Lampu indikator di rak memandu operator mengambil komponen yang benar, sehingga pengambilan lebih cepat dan akurat.</p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ToolsCarousel />
      <section className="section" aria-labelledby="produk-judul">
        <div className="wrap">
          <div className="section-head-row">
            <div className="section-head">
              <h2 id="produk-judul" className="h-section">Produk industri</h2>
              <p className="lede">Suku cadang, perkakas, dan komponen untuk operasional serta pemeliharaan peralatan industri.</p>
            </div>
            <Link className="btn btn-outline" href="/produk">Lihat katalog produk</Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 m-compact">
            <article className="card flex flex-col">
              <div className="media contain ratio-4-3 border-b border-[#E6EAF0]">
                <img src="/assets/img/barang/schneider.jpg" alt="MCCB Schneider Electric" loading="lazy" />
              </div>
              <div className="card-pad flex-1 flex flex-col">
                <h3 className="h-card">Standard parts</h3>
                <p className="body-sm mt-2 flex-1">Komponen listrik dan kontrol: circuit breaker, kontaktor, relay, push button, sensor, dan HMI.</p>
                <QuoteLink quote="Standard parts (komponen listrik &amp; kontrol)" kategori="Pengadaan Produk / Suku Cadang" className="btn btn-outline btn-sm mt-5">Minta penawaran</QuoteLink>
              </div>
            </article>
            <article className="card flex flex-col">
              <div className="media contain ratio-4-3 border-b border-[#E6EAF0]">
                <img src="/assets/img/barang/makita.jpg" alt="Blower cordless Makita dengan baterai dan charger" loading="lazy" />
              </div>
              <div className="card-pad flex-1 flex flex-col">
                <h3 className="h-card">Hand &amp; power tools</h3>
                <p className="body-sm mt-2 flex-1">Perkakas tangan, cordless power tools, dan toolkit untuk workshop serta lini perakitan.</p>
                <QuoteLink quote="Hand &amp; power tools" kategori="Pengadaan Produk / Suku Cadang" className="btn btn-outline btn-sm mt-5">Minta penawaran</QuoteLink>
              </div>
            </article>
            <article className="card flex flex-col">
              <div className="media contain ratio-4-3 border-b border-[#E6EAF0]">
                <img src="/assets/img/barang/festo.jpg" alt="Silinder pneumatik Festo" loading="lazy" />
              </div>
              <div className="card-pad flex-1 flex flex-col">
                <h3 className="h-card">Pneumatik, valve &amp; pompa</h3>
                <p className="body-sm mt-2 flex-1">Silinder, valve, pompa hidrolik, filter udara, dan komponen sistem perpipaan.</p>
                <QuoteLink quote="Pneumatik, valve &amp; pompa" kategori="Pengadaan Produk / Suku Cadang" className="btn btn-outline btn-sm mt-5">Minta penawaran</QuoteLink>
              </div>
            </article>
            <article className="card flex flex-col">
              <div className="media contain ratio-4-3 border-b border-[#E6EAF0]">
                <img src="/assets/img/barang/baut-titanium.jpg" alt="Baut titanium M14 custom" loading="lazy" />
              </div>
              <div className="card-pad flex-1 flex flex-col">
                <h3 className="h-card">Custom parts</h3>
                <p className="body-sm mt-2 flex-1">Part custom presisi, dies, punch tooling, dan komponen mekanikal sesuai gambar Anda.</p>
                <QuoteLink quote="Custom parts sesuai gambar" kategori="Machining &amp; Fabrikasi Custom" className="btn btn-outline btn-sm mt-5">Minta penawaran</QuoteLink>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="section bg-paper-2" aria-labelledby="kenapa-judul">
        <div className="wrap">
          <div className="section-head">
            <h2 id="kenapa-judul" className="h-section">Kenapa memilih ARASI</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-x-8 gap-y-10">
            <div className="border-t border-[#D5DCE5] pt-5">
              <span className="material-symbols-outlined text-[#001F4B] !text-[26px]" aria-hidden="true">engineering</span>
              <h3 className="font-bold text-[#001F4B] mt-3">Keahlian teknis</h3>
              <p className="body-sm mt-2">Memahami karakter komponen, mesin, dan cara operator bekerja di shop floor.</p>
            </div>
            <div className="border-t border-[#D5DCE5] pt-5">
              <span className="material-symbols-outlined text-[#001F4B] !text-[26px]" aria-hidden="true">memory</span>
              <h3 className="font-bold text-[#001F4B] mt-3">Teknologi tepat guna</h3>
              <p className="body-sm mt-2">Memilih mekanisme dan otomasi sesuai kebutuhan proses, tanpa biaya yang tidak perlu.</p>
            </div>
            <div className="border-t border-[#D5DCE5] pt-5">
              <span className="material-symbols-outlined text-[#001F4B] !text-[26px]" aria-hidden="true">square_foot</span>
              <h3 className="font-bold text-[#001F4B] mt-3">Presisi &amp; kualitas</h3>
              <p className="body-sm mt-2">Desain berdasarkan toleransi, fungsi mekanik, dan posisi komponen yang konsisten.</p>
            </div>
            <div className="border-t border-[#D5DCE5] pt-5">
              <span className="material-symbols-outlined text-[#001F4B] !text-[26px]" aria-hidden="true">handshake</span>
              <h3 className="font-bold text-[#001F4B] mt-3">Mitra yang bisa dipegang</h3>
              <p className="body-sm mt-2">Menjaga komitmen jadwal dan integritas untuk pelanggan baru maupun lama.</p>
            </div>
            <div className="border-t border-[#D5DCE5] pt-5">
              <span className="material-symbols-outlined text-[#001F4B] !text-[26px]" aria-hidden="true">route</span>
              <h3 className="font-bold text-[#001F4B] mt-3">Satu pintu</h3>
              <p className="body-sm mt-2">Dari asesmen, desain 3D, machining, perakitan, sampai komisioning di pabrik Anda.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="testi-judul">
        <div className="wrap">
          <div className="section-head">
            <h2 id="testi-judul" className="h-section">Kata klien</h2>
          </div>
          <figure className="card card-pad md:!p-10">
            <blockquote className="text-xl md:text-[1.75rem] font-semibold leading-snug tracking-tight text-[#001F4B] max-w-4xl text-balance">“Tingkat misposisi berkurang drastis dan setup time menjadi jauh lebih cepat sejak menggunakan jig buatan Arasi.”</blockquote>
            <figcaption className="mt-6 text-[15px]">
              <span className="font-bold">Bambang Haryanto</span>
              <span className="text-[#3F4654]">· Production Engineering Manager,</span>
              <span className="client !text-[15px]">PT Shin Heung Indonesia</span>
            </figcaption>
          </figure>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <figure className="card card-pad flex flex-col">
              <blockquote className="body flex-1 !text-[#0F172A]">“Solusi jig nesting dari Arasi presisi dan konsisten memenuhi standar inspeksi CMM kami.”</blockquote>
              <figcaption className="mt-5 pt-4 border-t border-[#E6EAF0] text-sm">
                <span className="block font-bold">Hendra Setiawan</span>
                <span className="block text-[#3F4654]">Plant Manager</span>
                <span className="client">Precision Tools Service, Inc.</span>
              </figcaption>
            </figure>
            <figure className="card card-pad flex flex-col">
              <blockquote className="body flex-1 !text-[#0F172A]">“Pengerjaan cepat, dan tim engineering Arasi responsif datang langsung ke pabrik saat asesmen dan trial fitting.”</blockquote>
              <figcaption className="mt-5 pt-4 border-t border-[#E6EAF0] text-sm">
                <span className="block font-bold">Rian Wijaya</span>
                <span className="block text-[#3F4654]">Tooling &amp; Maintenance Specialist</span>
                <span className="client">PT Indonesia Epson Industry</span>
              </figcaption>
            </figure>
            <figure className="card card-pad flex flex-col">
              <blockquote className="body flex-1 !text-[#0F172A]">“Integrasi pneumatic clamping dan safety interlock membuat proses operasi jauh lebih aman bagi operator lini.”</blockquote>
              <figcaption className="mt-5 pt-4 border-t border-[#E6EAF0] text-sm">
                <span className="block font-bold">Siti Aminah</span>
                <span className="block text-[#3F4654]">Production Head</span>
                <span className="client">PT KAO Indonesia</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="section bg-paper-2" aria-labelledby="faq-judul">
        <div className="wrap grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 id="faq-judul" className="h-section">Pertanyaan yang sering diajukan</h2>
            <p className="lede">
              Belum terjawab?{" "}
              <a className="font-semibold text-[#001F4B] underline underline-offset-4 hover:text-[#CC0000]" href="#kontak">Tanyakan langsung ke tim kami.</a>
            </p>
          </div>
          <div className="lg:col-span-8 border-t border-[#D5DCE5] divide-y divide-[#D5DCE5]">
            <details className="group py-5">
              <summary className="flex items-start justify-between gap-6 cursor-pointer list-none">
                <h3 className="font-bold text-lg text-[#001F4B] leading-snug">Bagaimana alur awal jika pabrik kami ingin memesan jig atau mesin custom?</h3>
                <span className="material-symbols-outlined text-[#001F4B] transition-transform group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <p className="body mt-3 max-w-[65ch]">Kirim gambar teknik (2D CAD / 3D model) atau sampel komponen. Tim engineer kami mengkaji kebutuhan proses dan fungsi clamping, lalu mengajukan konsep desain 3D beserta estimasi biaya dan durasi pengerjaan sebelum produksi disetujui.</p>
            </details>
            <details className="group py-5">
              <summary className="flex items-start justify-between gap-6 cursor-pointer list-none">
                <h3 className="font-bold text-lg text-[#001F4B] leading-snug">Berapa toleransi dan material yang biasa digunakan?</h3>
                <span className="material-symbols-outlined text-[#001F4B] transition-transform group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <p className="body mt-3 max-w-[65ch]">Toleransi pengerjaan hingga ±0.01 mm, tergantung fungsi part dan material. Material disesuaikan dengan beban dan keausan, misalnya baja perkakas SKD11, S45C/S50C, aluminium 6061/7075, dan POM untuk bagian yang tidak boleh menggores, ditambah perlakuan panas atau hard-chrome bila perlu.</p>
            </details>
            <details className="group py-5">
              <summary className="flex items-start justify-between gap-6 cursor-pointer list-none">
                <h3 className="font-bold text-lg text-[#001F4B] leading-snug">Apakah tim ARASI bisa survei langsung ke pabrik kami?</h3>
                <span className="material-symbols-outlined text-[#001F4B] transition-transform group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <p className="body mt-3 max-w-[65ch]">Ya. Tim engineer bisa dijadwalkan ke kawasan industri Cikarang (GIIC, EJIP, MM2100, Jababeka), Karawang (KIIC, Suryacipta), Bekasi, dan Jabodetabek untuk pengukuran stasiun kerja dan diskusi spesifikasi.</p>
            </details>
            <details className="group py-5">
              <summary className="flex items-start justify-between gap-6 cursor-pointer list-none">
                <h3 className="font-bold text-lg text-[#001F4B] leading-snug">Bagaimana pengujian sebelum serah terima?</h3>
                <span className="material-symbols-outlined text-[#001F4B] transition-transform group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <p className="body mt-3 max-w-[65ch]">Setiap jig dan sistem otomasi diuji di workshop: verifikasi dimensi, uji fungsi siklus pneumatik dan sensor, lalu diserahkan bersama laporan inspeksi dimensi.</p>
            </details>
            <details className="group py-5">
              <summary className="flex items-start justify-between gap-6 cursor-pointer list-none">
                <h3 className="font-bold text-lg text-[#001F4B] leading-snug">Apakah ARASI juga melayani suku cadang dan modifikasi sistem yang sudah ada?</h3>
                <span className="material-symbols-outlined text-[#001F4B] transition-transform group-open:rotate-180" aria-hidden="true">expand_more</span>
              </summary>
              <p className="body mt-3 max-w-[65ch]">Ya. Kami menyediakan suku cadang seperti silinder pneumatik, linear guide, servo motor, dan sensor, sekaligus melayani retrofit mesin lama, perpanjangan conveyor, dan penambahan poka-yoke di lini yang sudah berjalan.</p>
            </details>
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="artikel-judul">
        <div className="wrap">
          <div className="section-head-row">
            <div className="section-head">
              <h2 id="artikel-judul" className="h-section">Artikel Kami</h2>
              <p className="lede">Catatan teknis dari pengalaman tim engineering di lapangan.</p>
            </div>
            <Link className="link-arrow" href="/artikel">
              Semua artikel
              <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Link className="card card-hover flex flex-col" href="/artikel/poka-yoke-stamping">
              <div className="media ratio-16-10">
                <img src="/assets/img/real/jig-drl-2-design.jpg" alt="Desain 3D jig assy cover DRL" loading="lazy" />
              </div>
              <div className="card-pad flex-1 flex flex-col">
                <h3 className="h-card">Menekan defect punching dengan desain nested poka-yoke</h3>
                <p className="body-sm mt-2 flex-1">Geometri dudukan dan dual pneumatic clamping untuk mencegah lembaran logam bergeser.</p>
                <span className="link-arrow mt-4">
                  Baca selengkapnya
                  <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
                </span>
              </div>
            </Link>
            <Link className="card card-hover flex flex-col" href="/artikel/interlock-robot">
              <div className="media ratio-16-10">
                <img src="/assets/img/real/robot-painting-cad.jpg" alt="Desain 3D robot di atas base table" loading="lazy" className="object-[center_40%]" />
              </div>
              <div className="card-pad flex-1 flex flex-col">
                <h3 className="h-card">PLC dan safety interlock pada stasiun kerja robot</h3>
                <p className="body-sm mt-2 flex-1">Sinkronisasi sensor, interlock, dan robot controller agar lini perakitan aman.</p>
                <span className="link-arrow mt-4">
                  Baca selengkapnya
                  <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
                </span>
              </div>
            </Link>
            <Link className="card card-hover flex flex-col" href="/artikel/perawatan-pneumatik">
              <div className="media contain ratio-16-10">
                <img src="/assets/img/barang/smc.jpg" alt="Silinder pneumatik SMC" loading="lazy" />
              </div>
              <div className="card-pad flex-1 flex flex-col">
                <h3 className="h-card">Perawatan silinder pneumatik di area berdebu logam</h3>
                <p className="body-sm mt-2 flex-1">Pelumasan seal, filter regulator, dan pemilihan sensor proximity tahan getaran.</p>
                <span className="link-arrow mt-4">
                  Baca selengkapnya
                  <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>
      <KontakSection />
    </>
  );
}
