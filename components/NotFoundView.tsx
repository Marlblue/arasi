import Link from "next/link";

export default function NotFoundView() {
  return (
    <section className="page-hero">
      <div className="wrap">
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
    </section>
  );
}
