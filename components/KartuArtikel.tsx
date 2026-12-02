import Link from "next/link";
import { formatTanggal } from "@/lib/artikel";
import { coverSource } from "@/lib/sanity/image";
import type { ArticleCard } from "@/lib/sanity/types";

// Kartu artikel di beranda, daftar /artikel, dan "Artikel lainnya". `ringkas` dipakai di
// "Artikel lainnya": tanpa ringkasan, judulnya yang mengisi tinggi kartu.
export default function KartuArtikel({ a, ringkas = false }: { a: ArticleCard; ringkas?: boolean }) {
  const sampul = coverSource(a.coverImage, 800, 500);
  return (
    <Link className="card card-hover flex flex-col" href={`/artikel/${a.slug}`}>
      <div className="media ratio-16-10 bg-[#E6EAF0]">
        {sampul && <img src={sampul.src} alt="" loading="lazy" />}
      </div>
      <div className="card-pad flex-1 flex flex-col">
        <p className="meta">
          {a.category} · {formatTanggal(a.publishedAt)}
        </p>
        <h3 className={`h-card mt-1${ringkas ? " flex-1" : ""}`}>{a.title}</h3>
        {!ringkas && <p className="body-sm mt-3 flex-1">{a.excerpt}</p>}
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
