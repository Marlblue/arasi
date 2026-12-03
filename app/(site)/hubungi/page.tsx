import type { Metadata } from "next";
import Link from "next/link";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hubungi Kami",
  description: "Semua tautan PT Arasi Nusantara Perkasa dalam satu halaman: formulir konsultasi per kebutuhan, email, telepon, dan lokasi kantor serta workshop di Cikarang.",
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
                <Link href="/?kebutuhan=Jig%20%26%20Fixture%20Custom#kontak">
                  <span className="lt-box-img">
                    <img src="/assets/img/real/hd/jig-drl-1-mfg.jpg" alt="" loading="lazy" />
                  </span>
                  <strong>Jig &amp; Fixture Custom</strong>
                </Link>
              </li>
              <li className="lt-box">
                <Link href="/?kebutuhan=Otomasi%20%26%20Integrasi%20Robotik#kontak">
                  <span className="lt-box-img">
                    <img src="/assets/img/real/agv-unit.jpg" alt="" loading="lazy" />
                  </span>
                  <strong>Otomasi &amp; Robotik</strong>
                </Link>
              </li>
              <li className="lt-box">
                <Link href="/?kebutuhan=Machining%20%26%20Fabrikasi%20Custom#kontak">
                  <span className="lt-box-img">
                    <img src="/assets/img/real/mc-ycm-vmc.jpg" alt="" loading="lazy" />
                  </span>
                  <strong>Machining &amp; Fabrikasi</strong>
                </Link>
              </li>
              <li className="lt-box">
                <Link href="/?kebutuhan=Conveyor%20%26%20Modifikasi%20Fasilitas#kontak">
                  <span className="lt-box-img">
                    <img src="/assets/img/projects/bypass-conveyor.jpg" alt="" loading="lazy" />
                  </span>
                  <strong>Conveyor &amp; Modifikasi Fasilitas</strong>
                </Link>
              </li>
              <li className="lt-box lt-box-wide">
                <Link href="/?kebutuhan=Pengadaan%20Produk%20/%20Suku%20Cadang#kontak">
                  <span className="lt-box-img lt-box-shelf">
                    <img src="/assets/img/barang/festo.jpg" alt="" loading="lazy" />
                    <img src="/assets/img/barang/mitsubishi.jpg" alt="" loading="lazy" />
                    <img src="/assets/img/barang/makita.jpg" alt="" loading="lazy" />
                  </span>
                  <strong>Pengadaan &amp; Suku Cadang</strong>
                </Link>
              </li>
            </ul>
          </section>
          <section aria-labelledby="lt-langsung">
            <h2 id="lt-langsung" className="lt-label">Hubungi langsung</h2>
            <ul className="lt-tiles">
              <li>
                <a className="lt-tile" href="mailto:admin@arasinusa.co.id">
                  <span className="lt-tile-ico" aria-hidden="true">
                    <span className="material-symbols-outlined">mail</span>
                  </span>
                  Email
                </a>
              </li>
              <li>
                <a className="lt-tile" href="tel:+622189774919">
                  <span className="lt-tile-ico" aria-hidden="true">
                    <span className="material-symbols-outlined">call</span>
                  </span>
                  Telepon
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
