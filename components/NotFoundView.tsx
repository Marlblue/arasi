import Link from "next/link";
import { nav } from "@/lib/site";

// Halaman utama diambil dari data menu supaya daftar ini ikut berubah kalau menu berubah.
// Beranda sudah punya tombol sendiri di kiri.
const tujuan = nav.filter((n) => n.href !== "/");

export default function NotFoundView() {
  return (
    <section className="page-hero nf">
      <div className="wrap nf-grid">
        <div>
          <h1 className="h-display">Halaman tidak ditemukan</h1>
          <p className="lede">Alamat yang Anda buka sudah tidak ada atau salah ketik.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="btn btn-primary" href="/">
              Ke beranda
            </Link>
            <Link className="btn btn-outline" href="/hubungi">
              Hubungi kami
            </Link>
          </div>
        </div>
        <nav className="nf-nav" aria-labelledby="nf-judul">
          <h2 id="nf-judul" className="h-card">
            Atau lanjut ke
          </h2>
          <ul>
            {tujuan.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>
                  {n.label}
                  <span className="material-symbols-outlined" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
