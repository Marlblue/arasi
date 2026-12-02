import Link from "next/link";
import type { Artikel } from "@/lib/artikel";

// Kartu artikel di daftar /artikel dan di "Artikel lainnya". `ringkas` dipakai di
// "Artikel lainnya": tanpa ringkasan, judulnya yang mengisi tinggi kartu.
export default function KartuArtikel({ a, ringkas = false }: { a: Artikel; ringkas?: boolean }) {
  return (
    <Link className="card card-hover flex flex-col" href={`/artikel/${a.slug}`}>
      <div className={`media${a.gambarUtuh ? " contain" : ""} ratio-16-10`}>
        <img src={`/assets/img/${a.gambar}`} alt="" loading="lazy" />
      </div>
      <div className={`card-pad flex-1 flex flex-col${a.gambarUtuh ? " border-t border-[#E6EAF0]" : ""}`}>
        <p className="meta">{a.kategori}</p>
        <h3 className={`h-card mt-1${ringkas ? " flex-1" : ""}`}>{a.judul}</h3>
        {!ringkas && <p className="body-sm mt-3 flex-1">{a.ringkasan}</p>}
        <span className={`link-arrow ${ringkas ? "mt-4" : "mt-5"}`}>
          Baca selengkapnya
          <span className="material-symbols-outlined" aria-hidden="true">
            arrow_forward
          </span>
        </span>
      </div>
    </Link>
  );
}
