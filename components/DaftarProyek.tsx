"use client";

import { useState } from "react";
import Slider from "@/components/Slider";
import { kategoriProyek, proyek, type KategoriProyek } from "@/lib/portofolio";
import Gambar from "./Gambar";

export default function DaftarProyek() {
  const [kategori, setKategori] = useState<KategoriProyek | "all">("all");
  const nama = Object.fromEntries(kategoriProyek.map((k) => [k.id, k.nama])) as Record<KategoriProyek, string>;
  const chips = [{ id: "all" as const, nama: "Semua" }, ...kategoriProyek];
  const jumlah = (k: KategoriProyek | "all") => (k === "all" ? proyek.length : proyek.filter((p) => p.kategori === k).length);

  return (
    <section className="section" aria-labelledby="daftar-judul">
      <div className="wrap">
        <h2 id="daftar-judul" className="sr-only">
          Daftar proyek
        </h2>
        <div className="catalog-chips mb-4" role="group" aria-label="Saring proyek">
          {chips.map((k) => (
            <button
              key={k.id}
              type="button"
              className="chip"
              aria-pressed={kategori === k.id}
              onClick={() => setKategori(k.id)}
            >
              {k.nama} <span className="chip-n">{jumlah(k.id)}</span>
            </button>
          ))}
        </div>
        <p className="body-sm mb-6" aria-live="polite">
          <span>{jumlah(kategori)}</span> proyek ditampilkan
        </p>
        {/* Semua baris tetap dirender (hanya disembunyikan) supaya link /portofolio#agv dari
            beranda tetap menemukan barisnya walau filter sedang aktif. */}
        <div id="daftar-proyek" className="rows">
          {proyek.map((p) => (
            <article id={p.id} key={p.id} className="row" hidden={kategori !== "all" && p.kategori !== kategori}>
              <div className="row-text">
                <p className="meta">
                  {nama[p.kategori]} · {p.konteks}
                </p>
                <h3 className="h-card !text-[1.375rem] mt-1">{p.judul}</h3>
                {p.klien && <p className="client mt-1">{p.klien}</p>}
                <p className="body mt-3">{p.deskripsi}</p>
              </div>
              <ol className="route" aria-label="Tahapan pengerjaan">
                {p.tahapan.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ol>
              {p.slider ? (
                <Slider id={p.slider} className="ratio-4-3 rounded-lg" />
              ) : (
                <div className={`media ratio-4-3 rounded-lg${p.cad ? " contain border border-[#E6EAF0]" : ""}`}>
                  <Gambar src={`/assets/img/${p.gambar}`} alt={p.judul} loading="lazy" sizes="(min-width: 1024px) 400px, 100vw" />
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
