import type { Metadata } from "next";
import Link from "next/link";
import KartuArtikel from "@/components/KartuArtikel";
import KontakSection from "@/components/KontakSection";
import { artikel } from "@/lib/artikel";

export const metadata: Metadata = {
  title: "Artikel",
  description:
    "Catatan teknis tim engineering PT Arasi Nusantara Perkasa seputar jig, otomasi, perawatan, dan machining.",
};

export default function DaftarArtikel() {
  const [unggulan, ...lainnya] = artikel;
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <h1 className="h-display">Artikel</h1>
          <p className="lede">
            Catatan teknis dari pengalaman tim engineering ARASI di lapangan: jig, otomasi, perawatan, dan machining.
          </p>
        </div>
      </section>
      <section className="section" aria-labelledby="unggulan-judul">
        <div className="wrap">
          <h2 id="unggulan-judul" className="sr-only">
            Artikel unggulan
          </h2>
          <Link className="card card-hover grid lg:grid-cols-2" href={`/artikel/${unggulan.slug}`}>
            <div
              className={`media${unggulan.gambarUtuh ? " contain" : ""} ratio-16-10 lg:aspect-auto lg:min-h-[22rem] border-b lg:border-b-0 lg:border-r border-[#E6EAF0]`}
            >
              <img src={`/assets/img/${unggulan.gambar}`} alt="" />
            </div>
            <div className="card-pad lg:!p-10 flex flex-col justify-center">
              <p className="meta">{unggulan.kategori}</p>
              <h3 className="h-section !text-[clamp(1.5rem,2.4vw,2rem)] mt-2">{unggulan.judul}</h3>
              <p className="body mt-4">{unggulan.ringkasan}</p>
              <span className="btn btn-primary mt-8 self-start">
                Baca selengkapnya
                <span className="material-symbols-outlined" aria-hidden="true">
                  arrow_forward
                </span>
              </span>
            </div>
          </Link>
        </div>
      </section>
      <section className="section bg-paper-2" aria-labelledby="semua-judul">
        <div className="wrap">
          <div className="section-head">
            <h2 id="semua-judul" className="h-section">
              Artikel Kami
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lainnya.map((a) => (
              <KartuArtikel key={a.slug} a={a} />
            ))}
          </div>
        </div>
      </section>
      <KontakSection />
    </>
  );
}
