// Artikel ditulis di Sanity Studio (/studio), bukan di kode. Berkas ini cuma pembantu tampilan.

export function formatTanggal(iso: string) {
  return new Date(iso).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  });
}

/**
 * Serialisasi JSON-LD untuk <script type="application/ld+json">. JSON.stringify tidak
 * meng-escape "<", jadi teks dari Sanity yang memuat "</script>" akan menutup blok script
 * lebih awal. "<" tetap dibaca "<" oleh parser JSON, termasuk Google.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
