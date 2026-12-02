"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { nav, solusiSub } from "@/lib/site";

function aktif(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [buka, setBuka] = useState(false);
  const [subBuka, setSubBuka] = useState(false);
  const tombol = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);

  // Halaman di belakang panel dikunci supaya yang ter-scroll hanya isi menu.
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", buka);
    if (buka && panel.current) panel.current.scrollTop = 0;
    if (!buka) return;
    const tutupEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setBuka(false);
        tombol.current?.focus();
      }
    };
    // Di layar lebar menu desktop muncul lagi; panel yang tertinggal terbuka akan
    // tetap mengunci scroll halaman tanpa terlihat.
    const tutupLebar = () => {
      if (window.innerWidth >= 1280) setBuka(false);
    };
    document.addEventListener("keydown", tutupEsc);
    window.addEventListener("resize", tutupLebar);
    return () => {
      document.removeEventListener("keydown", tutupEsc);
      window.removeEventListener("resize", tutupLebar);
    };
  }, [buka]);

  const tutup = () => setBuka(false);

  // "Diskusikan Proyek" langsung ke form kontak, bukan ke /hubungi: form ada di bawah
  // semua halaman menu, jadi pengunjung tidak perlu pindah halaman dan kehilangan konteks.
  // /hubungi dan 404 tidak punya form, maka diarahkan ke form di beranda.
  const keForm = nav.some((n) => aktif(pathname, n.href)) ? "#kontak" : "/#kontak";
  const diskusikan = (e: MouseEvent<HTMLAnchorElement>) => {
    tutup();
    // 404 di bawah /artikel/ lolos cek pathname di atas, padahal tidak punya form.
    if (keForm === "#kontak" && !document.getElementById("kontak")) {
      e.preventDefault();
      router.push("/#kontak");
    }
  };

  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link className="site-logo" href="/" aria-label="PT Arasi Nusantara Perkasa, ke beranda">
          <img alt="PT Arasi Nusantara Perkasa" src="/assets/img/logo.png" width={900} height={187} />
        </Link>
        <nav className="nav-desktop" aria-label="Navigasi utama">
          {nav.map((n) =>
            n.href === "/solusi-industri" ? (
              <div className="dropdown" key={n.href}>
                <Link className="nav-link" href={n.href} aria-current={aktif(pathname, n.href) ? "page" : undefined}>
                  {n.label}
                  <span className="material-symbols-outlined" aria-hidden="true">
                    expand_more
                  </span>
                </Link>
                <div className="dropdown-menu">
                  {solusiSub.map((s) => (
                    <Link key={s.href} href={s.href}>
                      {s.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={n.href}
                className="nav-link"
                href={n.href}
                aria-current={aktif(pathname, n.href) ? "page" : undefined}
              >
                {n.label}
              </Link>
            ),
          )}
        </nav>
        <div className="flex items-center gap-2">
          <Link className="btn btn-primary btn-sm header-cta" href={keForm} onClick={diskusikan}>
            Diskusikan Proyek
          </Link>
          <button
            ref={tombol}
            type="button"
            className="menu-toggle"
            aria-label={buka ? "Tutup menu" : "Buka menu"}
            aria-expanded={buka}
            aria-controls="menu-mobile"
            onClick={() => setBuka((b) => !b)}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {buka ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>
      <nav
        ref={panel}
        id="menu-mobile"
        className={`nav-mobile${buka ? "" : " hidden"}`}
        aria-label="Navigasi utama (mobile)"
        onClick={(e) => {
          if (e.target === e.currentTarget) tutup();
        }}
      >
        <div className="wrap">
          {nav.map((n) =>
            n.href === "/solusi-industri" ? (
              <div key={n.href}>
                <div className="m-row">
                  <Link
                    className="m-link"
                    href={n.href}
                    aria-current={aktif(pathname, n.href) ? "page" : undefined}
                    onClick={tutup}
                  >
                    {n.label}
                  </Link>
                  <button
                    type="button"
                    className="m-expand"
                    aria-expanded={subBuka}
                    aria-controls="m-sub-solusi"
                    aria-label="Tampilkan sub-menu Solusi Industri"
                    onClick={() => setSubBuka((s) => !s)}
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      expand_more
                    </span>
                  </button>
                </div>
                <div id="m-sub-solusi" className="m-sub-list" hidden={!subBuka}>
                  {solusiSub.map((s) => (
                    <Link key={s.href} className="m-link m-sub" href={s.href} onClick={tutup}>
                      {s.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={n.href}
                className="m-link"
                href={n.href}
                aria-current={aktif(pathname, n.href) ? "page" : undefined}
                onClick={tutup}
              >
                {n.label}
              </Link>
            ),
          )}
          <Link className="btn btn-primary btn-block mt-5" href={keForm} onClick={diskusikan}>
            Diskusikan Proyek
          </Link>
        </div>
      </nav>
    </header>
  );
}
