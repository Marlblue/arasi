import type { MetadataRoute } from "next";
import { getArticleSitemapEntries } from "@/lib/sanity/queries";
import { site } from "@/lib/site";

// Ikut diperbarui saat artikel baru dipublish di Studio, sama seperti halaman artikel.
export const revalidate = 60;

// Dipakai juga oleh pemeriksa link rusak di Marlblue/website-ops: halaman yang tidak
// terdaftar di sini tidak ikut diperiksa.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const halaman = ["", "/solusi-industri", "/portofolio", "/produk", "/artikel", "/tentang-kami", "/hubungi"];
  const artikel = await getArticleSitemapEntries();
  return [
    ...halaman.map((p) => ({ url: `${site.url}${p}` })),
    ...artikel.map((a) => ({ url: `${site.url}/artikel/${a.slug}`, lastModified: a.updatedAt })),
  ];
}
