"use client";

import { useState } from "react";
import QuoteLink from "@/components/QuoteLink";
import { barang, kategoriProduk, type KategoriProduk } from "@/lib/produk";

export default function KatalogProduk() {
  const [kategori, setKategori] = useState<KategoriProduk | "all">("all");
  const [cari, setCari] = useState("");
  const q = cari.trim().toLowerCase();
  const nama = Object.fromEntries(kategoriProduk.map((k) => [k.id, k.nama])) as Record<KategoriProduk, string>;
  // Pencarian ikut mencocokkan nama kategori, sama seperti situs lama yang mencari di seluruh teks kartu.
  const tampil = barang.filter(
    (b) =>
      (kategori === "all" || b.kategori === kategori) &&
      (!q || `${b.brand} ${b.nama} ${nama[b.kategori]}`.toLowerCase().includes(q)),
  );
  const jumlah = (k: KategoriProduk) => barang.filter((b) => b.kategori === k).length;

  return (
    <section className="section" aria-labelledby="brand-judul">
      <div className="wrap">
        <div className="section-head-row !mb-8">
          <div className="section-head">
            <h2 id="brand-judul" className="h-section">
              Contoh barang yang pernah kami suplai
            </h2>
            <p className="lede">Brand dan tipe bisa disesuaikan dengan standar pabrik Anda.</p>
          </div>
          <div className="catalog-search w-full lg:w-80">
            <span className="material-symbols-outlined" aria-hidden="true">
              search
            </span>
            <label htmlFor="cari-produk" className="sr-only">
              Cari brand atau barang
            </label>
            <input
              id="cari-produk"
              type="search"
              placeholder="Cari brand atau barang"
              autoComplete="off"
              value={cari}
              onChange={(e) => setCari(e.target.value)}
            />
          </div>
        </div>
        <div className="catalog-bar">
          <div className="catalog-chips" role="group" aria-label="Saring kategori">
            <button type="button" className="chip" aria-pressed={kategori === "all"} onClick={() => setKategori("all")}>
              Semua <span className="chip-n">{barang.length}</span>
            </button>
            {kategoriProduk.map((k) => (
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
        </div>
        <p className="body-sm mt-4 mb-6" aria-live="polite">
          <span className="font-semibold text-[#0F172A]">{tampil.length}</span> barang ditampilkan
        </p>
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {tampil.map((b) => (
            <li key={b.slug} className="card flex flex-col">
              <div className="media contain ratio-1">
                <img src={`/assets/img/barang/${b.slug}.jpg`} alt={`${b.brand} ${b.nama}`} loading="lazy" />
              </div>
              <div className="px-4 pb-4 pt-3 border-t border-[#E6EAF0] flex-1 flex flex-col">
                <span className="font-bold text-[#001F4B]">{b.brand}</span>
                <span className="body-sm flex-1">{b.nama}</span>
                <span className="sr-only">{nama[b.kategori]}</span>
                <QuoteLink
                  quote={`${b.brand} ${b.nama}`}
                  kategori="Pengadaan Produk / Suku Cadang"
                  className="link-arrow group !no-underline !text-sm mt-3"
                >
                  <span className="underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-current">
                    Tanya harga
                  </span>
                  <span className="material-symbols-outlined" aria-hidden="true">
                    arrow_forward
                  </span>
                </QuoteLink>
              </div>
            </li>
          ))}
        </ul>
        {tampil.length === 0 && (
          <div className="card card-pad text-center mt-4">
            <p className="font-bold text-[#001F4B]">Tidak ada barang yang cocok.</p>
            <p className="body-sm mt-1">
              Coba kata lain, atau{" "}
              <a className="underline font-semibold text-[#001F4B]" href="#kontak">
                kirim nomor part-nya ke kami
              </a>
              .
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
