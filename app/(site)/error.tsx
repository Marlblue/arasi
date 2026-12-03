"use client";

import { useEffect } from "react";
import Link from "next/link";
import { site } from "@/lib/site";

// Di dalam grup (site), jadi header dan footer dari layout grup tetap tampil: pengunjung
// yang kena error masih bisa pindah halaman atau langsung menghubungi tim. Sebelum berkas
// ini ada, error render menampilkan halaman bawaan Next tanpa navigasi sama sekali.
//
// Kontaknya email dan telepon, bukan WhatsApp: nomor WhatsApp masih menunggu client
// (lihat lib/site.ts).
export default function Error({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  // `digest` sama dengan kode yang dicatat server dan yang dikabarkan ke grup ops
  // (instrumentation.ts), jadi laporan pengunjung bisa dicocokkan dengan log cPanel.
  useEffect(() => {
    console.error("[error boundary]", error.digest ?? "(tanpa digest)", error);
  }, [error]);

  return (
    <section className="page-hero">
      <div className="wrap">
        <h1 className="h-display">Terjadi kesalahan</h1>
        <p className="lede">
          Halaman ini gagal dimuat. Coba lagi, atau hubungi kami di{" "}
          <a className="underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>{" "}
          atau{" "}
          <a className="underline" href={site.phoneHref}>
            {site.phone}
          </a>
          .
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" className="btn btn-primary" onClick={() => retry()}>
            Coba lagi
          </button>
          <Link className="btn btn-outline" href="/">
            Ke beranda
          </Link>
        </div>
        {error.digest && <p className="body-sm mt-6">Kode kesalahan: {error.digest}</p>}
      </div>
    </section>
  );
}
