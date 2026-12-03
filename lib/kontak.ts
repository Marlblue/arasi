// Form kontak dikirim ke /api/konsultasi (Google Sheet + Telegram tim Arasi). Selama server
// belum dipasang, isinya dirakit jadi link mailto: yang membuka aplikasi email pengunjung.
// Dipisah dari komponen supaya bisa diuji tanpa browser.
import { kebutuhan, site } from "./site";

export type IsiKontak = {
  nama: string;
  perusahaan: string;
  email: string;
  telepon: string;
  kategori: string;
  pesan: string;
};

export function mailtoKontak(isi: IsiKontak): string {
  const kategori = isi.kategori || "Umum";
  const subjek = `Permintaan konsultasi: ${kategori} (${isi.perusahaan})`;
  const badan = [
    `Nama: ${isi.nama}`,
    `Perusahaan: ${isi.perusahaan}`,
    `Email: ${isi.email}`,
    `Telepon/WhatsApp: ${isi.telepon}`,
    `Kategori: ${kategori}`,
    "",
    "Kebutuhan:",
    isi.pesan,
  ].join("\n");
  return `mailto:${site.email}?subject=${encodeURIComponent(subjek)}&body=${encodeURIComponent(badan)}`;
}

export type JawabanKirim = { ok: true } | { ok: false; belumSiap: true } | { ok: false; belumSiap?: false; pesan: string };

const GAGAL_JARINGAN = "Koneksi terputus sebelum permintaan terkirim. Silakan coba lagi.";

/** POST isi form ke /api/konsultasi dan terjemahkan jawabannya untuk tampilan form. */
/** Nama kolom seperti yang tertulis di label form (components/FormKonsultasi.tsx). */
const LABEL_KOLOM: Record<string, string> = {
  nama: "Nama lengkap",
  perusahaan: "Perusahaan",
  email: "Email kantor",
  telepon: "Telepon / WhatsApp",
  kategori: "Jenis kebutuhan",
  pesan: "Ringkasan kebutuhan",
};

export async function kirimKonsultasi(isi: FormData, kirim: typeof fetch = fetch): Promise<JawabanKirim> {
  let res: Response;
  try {
    res = await kirim("/api/konsultasi", { method: "POST", body: isi });
  } catch {
    return { ok: false, pesan: GAGAL_JARINGAN };
  }
  const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; kolom?: string };
  if (res.ok && data.ok) return { ok: true };
  if (res.status === 503 && data.error === "belum-siap") return { ok: false, belumSiap: true };
  // Server menyebut kolom yang ditolak, supaya pengunjung tidak menebak-nebak.
  const label = data.kolom ? LABEL_KOLOM[data.kolom] : undefined;
  if (res.status === 400 && label) return { ok: false, pesan: `Isian "${label}" belum benar. Periksa kembali kolom tersebut.` };
  return { ok: false, pesan: data.error || "Pengiriman gagal diproses. Silakan coba lagi." };
}

/**
 * Nilai ?kebutuhan= dari tombol di halaman Hubungi. Hanya pilihan yang memang ada di
 * form yang diterima, supaya link yang diubah tangan tidak memilih opsi kosong.
 */
export function kebutuhanDariUrl(search: string): string | null {
  const nilai = new URLSearchParams(search).get("kebutuhan");
  return nilai && (kebutuhan as readonly string[]).includes(nilai) ? nilai : null;
}

/** Event yang dikirim tombol "Minta penawaran" dan kotak layanan /hubungi ke form di halaman yang sama. */
export const EVENT_PENAWARAN = "arasi:minta-penawaran";
export type DetailPenawaran = { quote?: string; kategori?: string };
