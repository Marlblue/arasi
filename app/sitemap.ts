import type { MetadataRoute } from "next";
import { artikel } from "@/lib/artikel";
import { site } from "@/lib/site";

// Dipakai juga oleh pemeriksa link rusak di Marlblue/website-ops: halaman yang tidak
// terdaftar di sini tidak ikut diperiksa.
export default function sitemap(): MetadataRoute.Sitemap {
  const halaman = ["", "/solusi-industri", "/portofolio", "/produk", "/artikel", "/tentang-kami", "/hubungi"];
  return [
    ...halaman.map((p) => ({ url: `${site.url}${p}` })),
    ...artikel.map((a) => ({ url: `${site.url}/artikel/${a.slug}` })),
  ];
}
