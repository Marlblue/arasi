"use client";

import { useEffect } from "react";
import { site } from "@/lib/site";
import "./globals.css";

// Cadangan terakhir kalau layout akar sendiri yang gagal. File ini menggantikan seluruh
// dokumen, jadi <html>/<body> dan stylesheet-nya dipasang sendiri, dan SiteShell sengaja
// tidak dipakai: bisa jadi justru bagian itu yang rusak. Font Inter dari layout akar tidak
// ikut termuat di sini; teksnya jatuh ke font sistem, dan itu cukup untuk halaman darurat.
export default function GlobalError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    console.error("[global error]", error.digest ?? "(tanpa digest)", error);
  }, [error]);

  return (
    <html lang="id">
      <body className="min-h-screen flex flex-col items-center justify-center px-5 text-center">
        <title>{`Terjadi kesalahan | ${site.name}`}</title>
        <h1 className="h-display">Terjadi kesalahan</h1>
        <p className="lede mx-auto mt-3 max-w-md">
          Situs sedang bermasalah. Coba lagi sebentar, atau hubungi kami di {site.email} atau {site.phone}.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" className="btn btn-primary" onClick={() => retry()}>
            Coba lagi
          </button>
          <a className="btn btn-outline" href={`mailto:${site.email}`}>
            Kirim email
          </a>
        </div>
        {error.digest && <p className="body-sm mt-6">Kode kesalahan: {error.digest}</p>}
      </body>
    </html>
  );
}
