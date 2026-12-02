import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import KartuArtikel from "@/components/KartuArtikel";
import KontakSection from "@/components/KontakSection";
import QuoteLink from "@/components/QuoteLink";
import { artikel, cariArtikel, menitBaca } from "@/lib/artikel";

// Semua artikel ada di kode, jadi slug di luar daftar langsung 404 tanpa dirender.
export const dynamicParams = false;

export function generateStaticParams() {
  return artikel.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/artikel/[slug]">): Promise<Metadata> {
  const a = cariArtikel((await params).slug);
  if (!a) return {};
  return {
    title: a.judul,
    description: a.ringkasan,
    openGraph: { type: "article", title: a.judul, description: a.ringkasan, images: [`/assets/img/${a.gambar}`] },
  };
}

export default async function HalamanArtikel({ params }: PageProps<"/artikel/[slug]">) {
  const a = cariArtikel((await params).slug);
  if (!a) notFound();
  const lainnya = artikel.filter((x) => x.slug !== a.slug).slice(0, 3);

  return (
    <>
      <article>
        <header className="page-hero !pb-10">
          <div className="wrap max-w-[56rem]">
            <nav aria-label="Breadcrumb" className="body-sm">
              <Link className="font-semibold text-[#001F4B] hover:underline underline-offset-4" href="/artikel">
                Artikel
              </Link>
              <span aria-hidden="true" className="mx-2">
                /
              </span>
              <span>{a.kategori}</span>
            </nav>
            <h1 className="h-display !text-[clamp(2rem,4vw,2.875rem)] mt-4">{a.judul}</h1>
            <p className="lede">{a.ringkasan}</p>
            <p className="body-sm mt-6">Tim Engineering PT Arasi Nusantara Perkasa · {menitBaca(a.isi)} menit baca</p>
          </div>
        </header>
        <div className="wrap max-w-[56rem] pt-10">
          <figure className={`media${a.gambarUtuh ? " contain border border-[#E6EAF0]" : ""} ratio-16-10 rounded-lg`}>
            <img src={`/assets/img/${a.gambar}`} alt={a.judul} />
          </figure>
          <div className="prose-arasi mt-10" dangerouslySetInnerHTML={{ __html: a.isi }} />
          <aside className="mt-14 rounded-lg bg-[#F5F7FA] border border-[#E6EAF0] p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-5 justify-between">
            <div>
              <h2 className="h-card">Punya kasus serupa di lini Anda?</h2>
              <p className="body-sm mt-1">Kirim gambar atau ceritakan masalahnya. Tim kami bantu cari solusinya.</p>
            </div>
            <QuoteLink quote={a.judul} kategori="Lainnya" className="btn btn-primary shrink-0">
              Diskusikan dengan tim
            </QuoteLink>
          </aside>
        </div>
      </article>
      <section className="section" aria-labelledby="lain-judul">
        <div className="wrap">
          <div className="section-head-row">
            <h2 id="lain-judul" className="h-section">
              Artikel lainnya
            </h2>
            <Link className="link-arrow" href="/artikel">
              Semua artikel
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {lainnya.map((x) => (
              <KartuArtikel key={x.slug} a={x} ringkas />
            ))}
          </div>
        </div>
      </section>
      <KontakSection />
    </>
  );
}
