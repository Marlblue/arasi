import Link from "next/link";
import { nav, site, solusiSub } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <img
            src="/assets/img/logo-white.png"
            alt={site.name}
            className="h-10 w-auto"
            width={900}
            height={187}
            loading="lazy"
          />
          <p className="mt-5 text-[15px] leading-relaxed max-w-xs">
            Engineering, machining, precision tools, fabrication, dan general supply untuk industri manufaktur.
          </p>
        </div>
        <div className="lg:col-span-2">
          <h3>Navigasi</h3>
          <ul className="grid gap-2.5 text-[15px]">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h3>Solusi</h3>
          <ul className="grid gap-2.5 text-[15px]">
            {solusiSub.map((s) => (
              <li key={s.href}>
                <Link href={s.href}>{s.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h3>Kontak</h3>
          <ul className="grid gap-2.5 text-[15px] leading-relaxed">
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <a href={site.phoneHref}>{site.phone}</a>
            </li>
            <li className="pt-2">
              <span className="text-white font-semibold">Kantor</span>
              <br />
              {site.kantor}
            </li>
            <li>
              <span className="text-white font-semibold">Workshop</span>
              <br />
              {site.workshop}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap py-6 text-sm">
          © {new Date().getFullYear()} {site.name}. Seluruh hak dilindungi.
        </div>
      </div>
    </footer>
  );
}
