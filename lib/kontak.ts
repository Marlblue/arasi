// Form kontak belum punya server penerima: isinya dirakit jadi link mailto: yang membuka
// aplikasi email pengunjung. Dipisah dari komponen supaya bisa diuji tanpa browser.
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

/**
 * Nilai ?kebutuhan= dari tombol di halaman Hubungi. Hanya pilihan yang memang ada di
 * form yang diterima, supaya link yang diubah tangan tidak memilih opsi kosong.
 */
export function kebutuhanDariUrl(search: string): string | null {
  const nilai = new URLSearchParams(search).get("kebutuhan");
  return nilai && (kebutuhan as readonly string[]).includes(nilai) ? nilai : null;
}

/** Event yang dikirim tombol "Minta penawaran" ke form kontak di halaman yang sama. */
export const EVENT_PENAWARAN = "arasi:minta-penawaran";
export type DetailPenawaran = { quote: string; kategori?: string };
