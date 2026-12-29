import type { Metadata } from "next";
import Link from "next/link";
import FormKonsultasi from "@/components/FormKonsultasi";
import QuoteLink from "@/components/QuoteLink";
import { site, waLink } from "@/lib/site";
import Gambar from "@/components/Gambar";

export const metadata: Metadata = {
  title: "Hubungi Kami",
  description: "Semua tautan PT Arasi Nusantara Perkasa dalam satu halaman: form konsultasi, email, telepon, dan lokasi kantor serta workshop di Cikarang.",
  alternates: { canonical: "/hubungi" },
};

export default function Hubungi() {
  return (
    <>
      <div className="lt">
        <div className="lt-wrap">
          <header className="lt-head">
            <Link className="lt-logo" href="/" aria-label="PT Arasi Nusantara Perkasa, ke beranda">
              <img src="/assets/img/favicon.png" alt="Logo PT Arasi Nusantara Perkasa" width="192" height="192" />
            </Link>
            <h1 className="lt-name">PT Arasi Nusantara Perkasa</h1>
            <p className="lt-tag">Engineering dan fabrikasi untuk industri manufaktur.</p>
            <p className="lt-pill">
              <span className="material-symbols-outlined" aria-hidden="true">location_on</span>
              Cikarang Selatan, Kab. Bekasi
            </p>
          </header>
          {/* Form langsung di halaman ini, paling atas tepat di bawah identitas: permintaan
              client, supaya pengunjung dari bio media sosial langsung melihatnya tanpa pindah ke
              beranda atau menggulir. Kotak layanan di bawah memilih kategorinya lewat #kontak. */}
          <section id="kontak" aria-label="Form konsultasi">
            <FormKonsultasi judul="h2" />
          </section>
          <ul className="lt-list" aria-label="Tautan utama">
            {site.whatsapp && (
              <li>
                <a className="lt-row lt-row-main" href={waLink("Halo ARASI, saya ingin konsultasi proyek.")} target="_blank" rel="noopener noreferrer">
                  <span className="lt-ico" aria-hidden="true">
                  <span className="material-symbols-outlined">chat</span>
                </span>
                  <span>Chat WhatsApp</span>
                  <span className="material-symbols-outlined" aria-hidden="true">chevron_right</span>
                </a>
              </li>
            )}
            <li>
              <Link className="lt-row" href="/">
                <span className="lt-ico" aria-hidden="true">
                  <span className="material-symbols-outlined">language</span>
                </span>
                <span>Website arasinusa.co.id</span>
                <span className="material-symbols-outlined" aria-hidden="true">chevron_right</span>
              </Link>
            </li>
          </ul>
          <section aria-labelledby="lt-konsultasi">
            <h2 id="lt-konsultasi" className="lt-label">Layanan kami</h2>
            <ul className="lt-boxes">
              <li className="lt-box">
                <QuoteLink kategori="Jig & Fixture Custom">
                  <span className="lt-box-img">
                    <Gambar src="/assets/img/real/hd/jig-drl-1-mfg.jpg" alt="" loading="lazy" sizes="(min-width: 640px) 280px, 50vw" />
                  </span>
                  <strong>Jig &amp; Fixture Custom</strong>
                </QuoteLink>
              </li>
              <li className="lt-box">
                <QuoteLink kategori="Otomasi & Integrasi Robotik">
                  <span className="lt-box-img">
                    <Gambar src="/assets/img/real/agv-unit.jpg" alt="" loading="lazy" sizes="(min-width: 640px) 280px, 50vw" />
                  </span>
                  <strong>Otomasi &amp; Robotik</strong>
                </QuoteLink>
              </li>
              <li className="lt-box">
                <QuoteLink kategori="Machining & Fabrikasi Custom">
                  <span className="lt-box-img">
                    <Gambar src="/assets/img/real/mc-ycm-vmc.jpg" alt="" loading="lazy" sizes="(min-width: 640px) 280px, 50vw" />
                  </span>
                  <strong>Machining &amp; Fabrikasi</strong>
                </QuoteLink>
              </li>
              <li className="lt-box">
                <QuoteLink kategori="Conveyor & Modifikasi Fasilitas">
                  <span className="lt-box-img">
                    <Gambar src="/assets/img/projects/bypass-conveyor.jpg" alt="" loading="lazy" sizes="(min-width: 640px) 280px, 50vw" />
                  </span>
                  <strong>Conveyor &amp; Modifikasi Fasilitas</strong>
                </QuoteLink>
              </li>
              <li className="lt-box lt-box-wide">
                <QuoteLink kategori="Pengadaan Produk / Suku Cadang">
                  <span className="lt-box-img lt-box-shelf">
                    <Gambar src="/assets/img/barang/festo.jpg" alt="" loading="lazy" sizes="(min-width: 640px) 280px, 50vw" />
                    <Gambar src="/assets/img/barang/mitsubishi.jpg" alt="" loading="lazy" sizes="(min-width: 640px) 280px, 50vw" />
                    <Gambar src="/assets/img/barang/makita.jpg" alt="" loading="lazy" sizes="(min-width: 640px) 280px, 50vw" />
                  </span>
                  <strong>Pengadaan &amp; Suku Cadang</strong>
                </QuoteLink>
              </li>
            </ul>
          </section>
          <section aria-labelledby="lt-langsung">
            <h2 id="lt-langsung" className="lt-label">Hubungi langsung</h2>
            {/* Alamat dan nomornya tampil langsung: pengunjung bisa menyalinnya ke email kantor
                atau ponsel lain tanpa harus membuka aplikasi lewat tautannya dulu. */}
            <ul className="lt-list">
              <li>
                <a className="lt-row" href={`mailto:${site.email}`}>
                  <span className="lt-ico" aria-hidden="true">
                    <span className="material-symbols-outlined">mail</span>
                  </span>
                  <span className="lt-row-text">
                    <small>Email</small>
                    {site.email}
                  </span>
                  <span className="material-symbols-outlined" aria-hidden="true">chevron_right</span>
                </a>
              </li>
              <li>
                <a className="lt-row" href={site.phoneHref}>
                  <span className="lt-ico" aria-hidden="true">
                    <span className="material-symbols-outlined">call</span>
                  </span>
                  <span className="lt-row-text">
                    <small>Telepon kantor</small>
                    {site.phone}
                  </span>
                  <span className="material-symbols-outlined" aria-hidden="true">chevron_right</span>
                </a>
              </li>
            </ul>
          </section>
          <section className="lt-loc" aria-labelledby="lt-lokasi">
            <div className="lt-loc-card">
              <iframe className="lt-map" src="https://www.google.com/maps?q=PT+Arasi+Nusantara+Perkasa,+Ruko+Lavenza+Blok+R4+No.+36,+Villa+Mutiara+Cikarang+1,+Ciantra,+Cikarang+Selatan&amp;z=16&amp;output=embed" title="Peta kantor PT Arasi Nusantara Perkasa" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              <div className="lt-loc-body">
                <h2 id="lt-lokasi">Kunjungi kami</h2>
                <p>
                  Ruko Lafenza Villa Mutiara Cikarang 1 Blok R4 No. 36
                  <br />
                  Cikarang Selatan, Kab. Bekasi
                </p>
                <a className="lt-loc-btn" href="https://www.google.com/maps/search/?api=1&amp;query=PT+Arasi+Nusantara+Perkasa%2C+Ruko+Lavenza+Blok+R4+No.+36%2C+Villa+Mutiara+Cikarang+1" target="_blank" rel="noopener noreferrer">
                  Petunjuk arah
                  <span className="material-symbols-outlined" aria-hidden="true">directions</span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
