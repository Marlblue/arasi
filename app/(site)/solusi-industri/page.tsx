import type { Metadata } from "next";
import Link from "next/link";
import KontakSection from "@/components/KontakSection";
import QuoteLink from "@/components/QuoteLink";
import Slider from "@/components/Slider";
import Gambar from "@/components/Gambar";

export const metadata: Metadata = {
  title: "Solusi Industri",
  description: "Jig & fixture custom, otomasi dan integrasi robotik, machining dan fabrikasi, serta conveyor dan modifikasi fasilitas produksi.",
  alternates: { canonical: "/solusi-industri" },
};

export default function SolusiIndustri() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <h1 className="h-display">Solusi industri</h1>
          <p className="lede">Perancangan dan pembuatan peralatan produksi, integrasi otomasi, serta modifikasi fasilitas sesuai kebutuhan proses manufaktur.</p>
          <nav className="mt-8 catalog-chips" aria-label="Lompat ke layanan">
            <a className="chip" href="#jig-fixture">Jig &amp; fixture</a>
            <a className="chip" href="#otomasi-robotik">Otomasi &amp; robotik</a>
            <a className="chip" href="#machining-fabrikasi">Machining &amp; fabrikasi</a>
            <a className="chip" href="#conveyor-modifikasi">Conveyor &amp; modifikasi</a>
          </nav>
        </div>
      </section>
      <section id="jig-fixture" className="section" aria-labelledby="jig-judul">
        <div className="wrap grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div>
            <h2 id="jig-judul" className="h-section">Jig &amp; fixture custom</h2>
            <p className="lede">Alat bantu untuk memosisikan dan menahan komponen selama proses produksi dan perakitan.</p>
            <p className="body mt-5">Kontur part dan titik referensinya menjadi acuan desain 3D. Targetnya clamping yang akurat, posisi yang berulang konsisten di setiap siklus, dan deformasi seminimal mungkin agar tidak muncul cacat di lini.</p>
            <dl className="spec mt-8 border-t border-[#D5DCE5] pt-6">
              <dt>Toleransi</dt>
              <dd>Hingga ±0.01 mm, tergantung fungsi dan material part</dd>
              <dt>Material</dt>
              <dd>S50C, SKD11, SS400, duralumin, POM</dd>
              <dt>Penggerak</dt>
              <dd>Toggle clamp manual atau siap pneumatik</dd>
            </dl>
            <QuoteLink quote="Jig &amp; fixture custom" kategori="Jig &amp; Fixture Custom" className="btn btn-primary mt-8">Konsultasi kebutuhan jig</QuoteLink>
          </div>
          <figure>
            <div className="grid grid-cols-2 gap-3">
              <div className="media ratio-1 rounded-lg">
                <Gambar src="/assets/img/real/jig-drl-2-design.jpg" alt="Desain 3D jig assy cover DRL" loading="lazy" sizes="(min-width: 1024px) 25vw, 50vw" />
              </div>
              <div className="media ratio-1 rounded-lg">
                <Gambar src="/assets/img/real/jig-drl-2-mfg.jpg" alt="Jig assy cover DRL hasil manufaktur" loading="lazy" sizes="(min-width: 1024px) 25vw, 50vw" />
              </div>
            </div>
            <figcaption className="body-sm mt-3">Jig Assy Cover DRL untuk PT Sugity Creatives: desain 3D (kiri) dan unit jadi (kanan).</figcaption>
          </figure>
        </div>
      </section>
      <section id="otomasi-robotik" className="section bg-paper-2" aria-labelledby="oto-judul">
        <div className="wrap">
          <div className="section-head">
            <h2 id="oto-judul" className="h-section">Otomasi &amp; integrasi robotik</h2>
            <p className="lede">Integrasi sistem untuk proses pengecatan, pemindahan material, dan pengambilan komponen di area produksi.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <article className="card flex flex-col">
              <Slider id="agv" className="ratio-4-3" />
              <div className="card-pad flex-1">
                <h3 className="h-card">AGV System</h3>
                <p className="body-sm mt-2">Automated guided vehicle untuk transfer material dan troli komponen secara terjadwal antar-workstation, dengan panduan magnetik atau QR.</p>
              </div>
            </article>
            <article className="card flex flex-col">
              <Slider id="robot-painting" className="ratio-4-3" />
              <div className="card-pad flex-1">
                <h3 className="h-card">Robot Painting Integrated System</h3>
                <p className="body-sm mt-2">Robot multi-axis untuk pelapisan cat yang seragam, overspray lebih sedikit, dan paparan operator yang lebih rendah. Dikendalikan PLC dan teaching pendant.</p>
              </div>
            </article>
            <article className="card flex flex-col">
              <Slider id="pick-to-light" className="ratio-4-3" />
              <div className="card-pad flex-1">
                <h3 className="h-card">Pick To Light System</h3>
                <p className="body-sm mt-2">Indikator LED di rak atau meja perakitan memandu pengambilan part dan mencegah salah ambil, terhubung ke panel HMI.</p>
              </div>
            </article>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <QuoteLink quote="Otomasi &amp; integrasi robotik" kategori="Otomasi &amp; Integrasi Robotik" className="btn btn-primary">Konsultasi proyek otomasi</QuoteLink>
            <Link className="link-arrow" href="/portofolio#agv">
              Lihat proyek otomasi
              <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>
      <section id="machining-fabrikasi" className="section" aria-labelledby="fab-judul">
        <div className="wrap grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div>
            <h2 id="fab-judul" className="h-section">Machining &amp; fabrikasi custom</h2>
            <p className="lede">Pemesinan komponen serta pembuatan perlengkapan industri berdasarkan fungsi dan spesifikasi penggunaan.</p>
            <ul className="mt-8 divide-y divide-[#E6EAF0] border-y border-[#E6EAF0]">
              <li className="py-4">
                <h3 className="font-bold text-[#001F4B]">Folding pallet</h3>
                <p className="body-sm mt-1">Palet baja lipat untuk penumpukan komponen yang aman dan hemat ruang saat kosong.</p>
              </li>
              <li className="py-4">
                <h3 className="font-bold text-[#001F4B]">Trolley &amp; handling cart</h3>
                <p className="body-sm mt-1">Troli custom dengan bantalan pelindung dan roda berpengunci untuk panel bodi dan pipa.</p>
              </li>
              <li className="py-4">
                <h3 className="font-bold text-[#001F4B]">Tools cabinet &amp; rak jig</h3>
                <p className="body-sm mt-1">Kabinet perkakas dengan laci bersekat untuk tool holder, reamer, dan alat ukur.</p>
              </li>
            </ul>
            <dl className="spec mt-6">
              <dt>Mesin</dt>
              <dd>CNC milling, vertical machining center, wire-cut EDM, EDM, bubut, surface grinder</dd>
              <dt>Finishing</dt>
              <dd>Blackening, anodizing, hard chrome</dd>
            </dl>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <QuoteLink quote="Machining &amp; fabrikasi custom" kategori="Machining &amp; Fabrikasi Custom" className="btn btn-primary">Konsultasi pekerjaan fabrikasi</QuoteLink>
              <Link className="link-arrow" href="/#fasilitas">
                Daftar mesin workshop
                <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <figure>
              <div className="media ratio-1 rounded-lg">
                <Gambar src="/assets/img/real/folding-pallet.jpg" alt="Folding pallet" loading="lazy" sizes="(min-width: 1024px) 25vw, 50vw" />
              </div>
              <figcaption className="body-sm mt-2">Folding pallet · PT Sugity Creatives</figcaption>
            </figure>
            <figure>
              <div className="media ratio-1 rounded-lg">
                <Gambar src="/assets/img/real/trolley-pipe-ac.jpg" alt="Trolley pipe AC" loading="lazy" sizes="(min-width: 1024px) 25vw, 50vw" />
              </div>
              <figcaption className="body-sm mt-2">Trolley pipe AC · LG Electronics Indonesia</figcaption>
            </figure>
            <figure>
              <div className="media ratio-1 rounded-lg">
                <Gambar src="/assets/img/real/tools-cabinet.jpg" alt="Tools cabinet stainless" loading="lazy" sizes="(min-width: 1024px) 25vw, 50vw" />
              </div>
              <figcaption className="body-sm mt-2">Tools cabinet · PT KAO Indonesia</figcaption>
            </figure>
            <figure>
              <div className="media ratio-1 rounded-lg">
                <Gambar src="/assets/img/real/mc-ycm-vmc.jpg" alt="Vertical machining center YCM MV106A" loading="lazy" className="!object-contain bg-white" sizes="(min-width: 1024px) 25vw, 50vw" />
              </div>
              <figcaption className="body-sm mt-2">Vertical machining center di workshop</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section id="conveyor-modifikasi" className="section bg-paper-2" aria-labelledby="mod-judul">
        <div className="wrap grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <figure className="lg:order-2">
            <div className="media ratio-4-3 rounded-lg">
              <Gambar src="/assets/img/projects/bypass-conveyor.jpg" alt="Bypass conveyor dengan belt biru di area produksi" loading="lazy" sizes="(min-width: 1024px) 25vw, 50vw" />
            </div>
            <figcaption className="body-sm mt-3">Bypass conveyor lini roti lapis dan dorayaki untuk PT Nippon Indosari Corpindo (Sari Roti).</figcaption>
          </figure>
          <div className="lg:order-1">
            <h2 id="mod-judul" className="h-section">Conveyor &amp; modifikasi fasilitas</h2>
            <p className="lede">Penyesuaian jalur pemindahan produk dan fasilitas pendukung sesuai kebutuhan operasional pabrik.</p>
            <p className="body mt-5">Modifikasi dirancang dengan mengutamakan K3 dan waktu siklus: dari jalur bypass conveyor saat perbaikan lini, sampai tangga akses operator yang ergonomis.</p>
            <ul className="mt-8 divide-y divide-[#D5DCE5] border-y border-[#D5DCE5]">
              <li className="py-4">
                <h3 className="font-bold text-[#001F4B]">Bypass conveyor</h3>
                <p className="body-sm mt-1">Mengalihkan aliran barang saat perawatan tanpa menghentikan seluruh lini produksi.</p>
              </li>
              <li className="py-4">
                <h3 className="font-bold text-[#001F4B]">Modifikasi tangga operator</h3>
                <p className="body-sm mt-1">Platform pijakan, handrail, dan pijakan anti-slip sesuai postur kerja operator.</p>
              </li>
            </ul>
            <QuoteLink quote="Conveyor &amp; modifikasi fasilitas" kategori="Conveyor &amp; Modifikasi Fasilitas" className="btn btn-primary mt-8">Konsultasi modifikasi fasilitas</QuoteLink>
          </div>
        </div>
      </section>
      <KontakSection />
    </>
  );
}
