@AGENTS.md

# Catatan untuk Claude

Baca [README.md](README.md) dulu untuk peta folder dan cara deploy-nya. Berkas ini hanya
memuat hal yang khusus berlaku saat mengedit repo ini. Isi `AGENTS.md` ditulis ulang oleh
`next dev`, jadi catatan khusus repo ini ditaruh di sini.

## Gaya kode

- **Komentar menjelaskan _kenapa_, bukan _apa_.**
- Bahasa Indonesia untuk teks yang dilihat pengunjung dan untuk komentar.
- Tidak ada `any`. Lint ikut jadi gerbang deploy.
- Artikel ditulis di Sanity Studio (/studio), bukan di kode.
- Data yang sering berubah (produk, proyek, kontak) ada di `lib/`, bukan di
  halaman. Ubah datanya, jangan menyalin markup kartu.
- Gambar di `public/assets/img/` dipasang lewat `components/Gambar.tsx`, bukan `next/image`:
  optimizer Next di cPanel memicu 508 karena batas proses akun, dan sharp sengaja tidak ikut
  ke bundel. Setelah menambah atau mengganti gambar, jalankan `pnpm images:variants` dan
  commit hasilnya; `lib/gambar.test.ts` gagal kalau lupa.
- Ikon Material Symbols baru wajib ditambahkan ke `lib/ikon.ts`, atau ia tampil sebagai kata.

## Gaya tulisan

Berlaku untuk semua yang kamu tulis di repo ini: komentar kode, pesan commit, dokumen,
teks yang dilihat pengunjung, dan jawaban di terminal.

- **Tanpa emoji dan emotikon.** Kalau butuh penanda status di keluaran skrip, pakai kata
  (`OK`, `GAGAL`, `LEWAT`) atau tanda ASCII biasa seperti `->`.
- **Jangan pakai tanda pisah panjang (em dash).** Pakai titik dua, koma, tanda kurung,
  atau pecah jadi dua kalimat.

## Sebelum menyatakan selesai

```bash
pnpm test && pnpm lint && pnpm typecheck
pnpm build && pnpm test:e2e
```

Lalu buka halaman yang disentuh lewat `pnpm dev` dan periksa di lebar HP dan desktop.

## Repo ini publik

Semua yang di-commit terbaca siapa pun, termasuk setelah dihapus dari commit berikutnya,
begitu juga log Actions dan artifact. Jadi isi form pengunjung, nomor dan email pribadi,
data pelanggan, dan nilai rahasia tidak boleh masuk ke berkas `app/`, `lib/`, skrip, tes,
maupun komentar. Email dan nomor bisnis yang memang tampil di situs tidak masalah.

Kalau ada yang perlu dicadangkan dan isinya data pribadi, tempatnya di repo
`Marlblue/automation` yang private. Secret GitHub tetap rahasia, dan pull request dari
fork tidak mendapat secret. Kalau sebuah kunci sempat ter-commit, cabut atau ganti dulu di
layanan asalnya: menghapus berkasnya saja tidak cukup.

## Data yang masih menunggu client

- Nomor WhatsApp belum ada. Isi `whatsapp` di `lib/site.ts`: tombol WhatsApp melayang dan
  baris "Chat WhatsApp" di `/hubungi` baru muncul setelah terisi.
- Nama di testimoni beranda berasal dari draf Stitch dan belum dikonfirmasi client, padahal
  perusahaannya nyata. Notulen rapat 18 November 2026 poin 5: tim Pak Tommy meninjau ulang
  dan melengkapinya dengan dokumentasi serah terima. Datanya di `lib/beranda.ts`; jangan
  menambah testimoni bernama tanpa izin klien.
- Project Sanity sudah dibuat (ID `p81y3o8o`, dataset `production`), tapi belum ada artikel.
