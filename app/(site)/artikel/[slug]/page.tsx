import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import KartuArtikel from "@/components/KartuArtikel";
import KontakSection from "@/components/KontakSection";
import QuoteLink from "@/components/QuoteLink";
import { formatTanggal, serializeJsonLd } from "@/lib/artikel";
import { coverSource } from "@/lib/sanity/image";
import { getAllArticleSlugs, getArticleBySlug, getOtherArticles } from "@/lib/sanity/queries";
import { GAMBAR_BAGIKAN, site } from "@/lib/site";

export const revalidate = 60;

// Style yang bisa dipilih di Studio dibatasi ke yang ada di sini (sanity/schemaTypes/article.ts).
// Gayanya ada di .prose-arasi (app/arasi.css).
const komponen: PortableTextComponents = {
  marks: {
    link: ({ children, value }) => {
      const href: string = value?.href ?? "";
      // href datang dari dataset; selain http(s)/mailto/tel dibuang supaya "javascript:" tidak lolos.
      const aman = /^(https?:|mailto:|tel:|\/)/i.test(href) ? href : undefined;
      const luar = /^https?:/i.test(href);
      return (
        <a href={aman} {...(luar && { target: "_blank", rel: "noopener noreferrer" })}>
          {children}
        </a>
      );
    },
  },
};

export async function generateStaticParams() {
  const slugs = await getAllArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/artikel/[slug]">): Promise<Metadata> {
  const a = await getArticleBySlug((await params).slug);
  if (!a) return {};
  const sampul = coverSource(a.coverImage, 1200, 630);
  const seo = a.seo ?? {};
  const deskripsi = seo.metaDescription || a.excerpt;
  const ogJudul = seo.ogTitle || seo.seoTitle || a.title;
  const ogDeskripsi = seo.ogDescription || deskripsi;
  const keywords = [seo.focusKeyword, ...(seo.secondaryKeywords ?? [])].filter((k): k is string => Boolean(k));
  return {
    // SEO Title ditulis lengkap oleh editor, jadi template nama perusahaan tidak ditambahkan.
    title: seo.seoTitle ? { absolute: seo.seoTitle } : a.title,
    description: deskripsi,
    ...(keywords.length > 0 && { keywords }),
    alternates: { canonical: `/artikel/${a.slug}` },
    openGraph: {
      type: "article",
      title: ogJudul,
      description: ogDeskripsi,
      url: `${site.url}/artikel/${a.slug}`,
      publishedTime: a.publishedAt,
      // openGraph di sini mengganti seluruh openGraph layout akar, jadi cadangannya ditulis lagi.
      images: [sampul ? { url: sampul.src, width: 1200, height: 630, alt: sampul.alt } : GAMBAR_BAGIKAN],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.twitterTitle || ogJudul,
      description: seo.twitterDescription || ogDeskripsi,
      ...(sampul && { images: [sampul.src] }),
    },
  };
}

export default async function HalamanArtikel({ params }: PageProps<"/artikel/[slug]">) {
  const { slug } = await params;
  const [a, lainnya] = await Promise.all([getArticleBySlug(slug), getOtherArticles(slug, 3)]);
  if (!a) notFound();
  const sampul = coverSource(a.coverImage, 1600, 1000);
  const sampulOg = coverSource(a.coverImage, 1200, 630);
  const faq = (a.seo?.faq ?? []).filter((x) => x?.question && x?.answer);
  // Tanpa schema Article, Google menebak sendiri judul, tanggal, dan gambar artikel. Gambar
  // dihilangkan kalau tidak ada sampul, bukan diisi kosong.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.seo?.metaDescription || a.excerpt,
    ...(sampulOg && { image: sampulOg.src }),
    datePublished: a.publishedAt,
    dateModified: a.updatedAt,
    mainEntityOfPage: `${site.url}/artikel/${a.slug}`,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  };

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
              <span>{a.category}</span>
            </nav>
            <h1 className="h-display !text-[clamp(2rem,4vw,2.875rem)] mt-4">{a.title}</h1>
            <p className="lede">{a.excerpt}</p>
            <p className="body-sm mt-6">
              Tim Engineering {site.name} · {formatTanggal(a.publishedAt)}
            </p>
          </div>
        </header>
        <div className="wrap max-w-[56rem] pt-10">
          {sampul && (
            <figure className="media ratio-16-10 rounded-lg">
              <img src={sampul.src} alt={sampul.alt} fetchPriority="high" />
            </figure>
          )}
          <div className="prose-arasi mt-10">
            <PortableText value={a.content ?? []} components={komponen} />
          </div>
          <script
            type="application/ld+json"
            // Judul dan ringkasan datang dari Sanity: serializeJsonLd meng-escape "<".
            dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
          />
          {/* FAQ di Studio tidak tampil di halaman, hanya dikirim sebagai FAQ schema untuk Google. */}
          {faq.length > 0 && (
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: serializeJsonLd({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: faq.map((x) => ({
                    "@type": "Question",
                    name: x.question,
                    acceptedAnswer: { "@type": "Answer", text: x.answer },
                  })),
                }),
              }}
            />
          )}
          <aside className="mt-14 rounded-lg bg-[#F5F7FA] border border-[#E6EAF0] p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-5 justify-between">
            <div>
              <h2 className="h-card">Punya kasus serupa di lini Anda?</h2>
              <p className="body-sm mt-1">Kirim gambar atau ceritakan masalahnya. Tim kami bantu cari solusinya.</p>
            </div>
            <QuoteLink quote={a.title} kategori="Lainnya" className="btn btn-primary shrink-0">
              Diskusikan dengan tim
            </QuoteLink>
          </aside>
        </div>
      </article>
      {lainnya.length > 0 && (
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
                <KartuArtikel key={x._id} a={x} ringkas />
              ))}
            </div>
          </div>
        </section>
      )}
      <KontakSection />
    </>
  );
}
