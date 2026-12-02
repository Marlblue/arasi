import type { Metadata } from "next";
import KontakSection from "@/components/KontakSection";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: "Profil, visi misi, legalitas, fasilitas mesin, serta alamat kantor dan workshop PT Arasi Nusantara Perkasa di Cikarang Selatan.",
};

export default function TentangKami() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <h1 className="h-display">PT Arasi Nusantara Perkasa</h1>
            <p className="mt-4 font-semibold text-[#CC0000] text-balance">Engineering · Machining · Precision Tools · Fabrication · General Supply</p>
            <p className="lede">Kami bergerak di bidang pengadaan barang industri, perancangan dan pembuatan peralatan produksi, serta integrasi sistem otomasi untuk kebutuhan manufaktur. Kantor dan workshop berlokasi di Cikarang Selatan, Kabupaten Bekasi.</p>
            <ul className="mt-8 grid sm:grid-cols-3 gap-6 border-t border-[#D5DCE5] pt-6">
              <li>
                <span className="block font-bold text-[#001F4B]">Toleransi presisi</span>
                <span className="body-sm">Hingga ±0.01 mm dengan permesinan CNC</span>
              </li>
              <li>
                <span className="block font-bold text-[#001F4B]">Inspeksi sebelum kirim</span>
                <span className="body-sm">Verifikasi dimensi dan uji fungsi di workshop</span>
              </li>
              <li>
                <span className="block font-bold text-[#001F4B]">Satu pintu</span>
                <span className="body-sm">Dari desain CAD, fabrikasi, sampai komisioning</span>
              </li>
            </ul>
          </div>
          <figure className="lg:col-span-5">
            <div className="media ratio-4-3 rounded-lg">
              <img src="/assets/img/real/kao-halal-2.jpg" alt="Tim ARASI berdiskusi dengan tim klien di area produksi" className="object-[center_30%]" />
            </div>
            <figcaption className="body-sm mt-3">Tim ARASI saat pekerjaan Halal Certify Tools di PT KAO Indonesia.</figcaption>
          </figure>
        </div>
      </section>
      <section className="section" aria-labelledby="visi-judul">
        <div className="wrap">
          <div className="section-head">
            <h2 id="visi-judul" className="h-section">Visi, misi &amp; nilai</h2>
          </div>
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <h3 className="font-bold text-[#CC0000]">Visi</h3>
              <p className="mt-3 text-2xl md:text-3xl font-extrabold leading-snug tracking-tight text-[#001F4B] text-balance">“Menjadi perusahaan penyedia solusi dan sistem industri yang unggul.”</p>
              <h3 className="font-bold text-[#CC0000] mt-10">Nilai</h3>
              <p className="body mt-3">Komitmen dan integritas menjadi dasar dalam menjalankan usaha. Kami menjalin hubungan dengan pemangku kepentingan atas dasar saling menghormati dan percaya, serta bekerja sama untuk terus berinovasi.</p>
            </div>
            <div className="lg:col-span-7">
              <h3 className="font-bold text-[#CC0000]">Misi</h3>
              <ol className="mt-3 border-t border-[#D5DCE5] divide-y divide-[#D5DCE5]">
                <li className="py-5 grid sm:grid-cols-[10rem_1fr] gap-2">
                  <span className="h-card">Solusi</span>
                  <p className="body">Menyediakan solusi berkelanjutan yang mengutamakan presisi, akurasi, dan nilai tambah bagi produk.</p>
                </li>
                <li className="py-5 grid sm:grid-cols-[10rem_1fr] gap-2">
                  <span className="h-card">Kepuasan</span>
                  <p className="body">Membangun hubungan yang baik dengan pelanggan, pemangku kepentingan, dan masyarakat.</p>
                </li>
                <li className="py-5 grid sm:grid-cols-[10rem_1fr] gap-2">
                  <span className="h-card">Kontribusi</span>
                  <p className="body">Berkontribusi pada kesejahteraan masyarakat dan menyediakan sistem berbasis teknologi untuk memenuhi kebutuhan industri.</p>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>
      <section className="section bg-paper-2" aria-labelledby="legal-judul">
        <div className="wrap grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 id="legal-judul" className="h-section">Legalitas usaha</h2>
            <p className="lede">Identitas badan usaha untuk kebutuhan vendor registration dan pengadaan.</p>
          </div>
          <div className="lg:col-span-8">
            <dl className="card divide-y divide-[#E6EAF0]">
              <div className="grid sm:grid-cols-[14rem_1fr] gap-1 px-6 py-5">
                <dt className="font-semibold text-[#001F4B]">No. AHU</dt>
                <dd className="text-[17px] font-semibold tabular-nums">AHU-00666562.AH.01.01. Tahun 2021</dd>
              </div>
              <div className="grid sm:grid-cols-[14rem_1fr] gap-1 px-6 py-5">
                <dt className="font-semibold text-[#001F4B]">NIB (Nomor Induk Berusaha)</dt>
                <dd className="text-[17px] font-semibold tabular-nums">0311210014785</dd>
              </div>
              <div className="grid sm:grid-cols-[14rem_1fr] gap-1 px-6 py-5">
                <dt className="font-semibold text-[#001F4B]">SPPKP</dt>
                <dd className="text-[17px] font-semibold tabular-nums">S-5934/PKP/KPP.220202/2023</dd>
              </div>
              <div className="grid sm:grid-cols-[14rem_1fr] gap-1 px-6 py-5">
                <dt className="font-semibold text-[#001F4B]">NPWP</dt>
                <dd className="text-[17px] font-semibold tabular-nums">43.981.521.8-413.000</dd>
              </div>
            </dl>
            <p className="body-sm mt-4">
              Salinan dokumen dapat diminta melalui{" "}
              <a className="font-semibold text-[#001F4B] underline underline-offset-4" href="mailto:admin@arasinusa.co.id">admin@arasinusa.co.id</a>
              .
            </p>
          </div>
        </div>
      </section>
      <section id="lokasi" className="section" aria-labelledby="lokasi-judul">
        <div className="wrap">
          <div className="section-head">
            <h2 id="lokasi-judul" className="h-section">Kantor &amp; workshop</h2>
            <p className="lede">Keduanya berada di Cikarang Selatan, dekat kawasan industri GIIC, EJIP, MM2100, dan Jababeka.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <article className="card card-pad flex flex-col">
              <h3 className="h-card">Kantor</h3>
              <p className="body-sm mt-1">Administrasi, engineering review, dan penawaran</p>
              <p className="body mt-5 !text-[#0F172A]">Ruko Lafenza Villa Mutiara Cikarang 1 Blok R4 No. 36, Kec. Cikarang Selatan, Kab. Bekasi, Jawa Barat</p>
              <ul className="mt-5 grid gap-2 text-[15px]">
                <li className="flex gap-3">
                  <span className="material-symbols-outlined text-[#3F4654]" aria-hidden="true">schedule</span>
                  Senin–Jumat, 08.00–17.00 WIB
                </li>
                <li className="flex gap-3">
                  <span className="material-symbols-outlined text-[#3F4654]" aria-hidden="true">call</span>
                  <a className="font-semibold text-[#001F4B] hover:underline underline-offset-4" href="tel:+622189774919">(021) 897 74919</a>
                </li>
                <li className="flex gap-3">
                  <span className="material-symbols-outlined text-[#3F4654]" aria-hidden="true">mail</span>
                  <a className="font-semibold text-[#001F4B] hover:underline underline-offset-4" href="mailto:admin@arasinusa.co.id">admin@arasinusa.co.id</a>
                </li>
              </ul>
              <a className="link-arrow mt-auto pt-6" href="https://www.google.com/maps/search/?api=1&amp;query=Ruko+Lafenza+Villa+Mutiara+Cikarang" target="_blank" rel="noopener noreferrer">
                Buka di Google Maps
                <span className="material-symbols-outlined" aria-hidden="true">open_in_new</span>
              </a>
            </article>
            <article className="card card-pad flex flex-col">
              <h3 className="h-card">Workshop</h3>
              <p className="body-sm mt-1">Machining, fabrikasi, perakitan, dan uji fungsi</p>
              <p className="body mt-5 !text-[#0F172A]">Kp. Nambo RT 011 RW 008, Sukasejati, Cikarang Selatan, Kab. Bekasi, Jawa Barat</p>
              <ul className="mt-5 grid gap-2 text-[15px]">
                <li className="flex gap-3">
                  <span className="material-symbols-outlined text-[#3F4654]" aria-hidden="true">precision_manufacturing</span>
                  CNC milling, wire-cut, EDM, bubut, grinding
                </li>
                <li className="flex gap-3">
                  <span className="material-symbols-outlined text-[#3F4654]" aria-hidden="true">straighten</span>
                  Area inspeksi dimensi
                </li>
                <li className="flex gap-3">
                  <span className="material-symbols-outlined text-[#3F4654]" aria-hidden="true">health_and_safety</span>
                  Area akses terbatas dengan standar K3
                </li>
              </ul>
              <a className="link-arrow mt-auto pt-6" href="https://www.google.com/maps/search/?api=1&amp;query=Sukasejati+Cikarang+Selatan+Bekasi" target="_blank" rel="noopener noreferrer">
                Buka di Google Maps
                <span className="material-symbols-outlined" aria-hidden="true">open_in_new</span>
              </a>
            </article>
          </div>
        </div>
      </section>
      <KontakSection />
    </>
  );
}
