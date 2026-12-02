# PT Arasi Nusantara Perkasa

Situs company profile [arasinusa.co.id](https://arasinusa.co.id): jig & fixture,
machining, fabrikasi, integrasi otomasi, dan general supply industri di Cikarang.

Next.js 16 (App Router) + Tailwind CSS 4. Dihosting di Niagahoster sebagai aplikasi
Node.js di cPanel (Passenger), bukan Vercel. Deploy otomatis setiap push ke `main`.
Stack dan cara deploy-nya sama dengan nawwaf_friends, kalih-signature, dan sdbi.

Sampai Desember 2026 situs ini berupa HTML statis yang dirakit skrip Python (`_src/`,
`website/`). Isinya dipindah apa adanya ke Next; riwayatnya masih ada di git.

## Menjalankan secara lokal

Butuh Node 24 dan pnpm (versinya dikunci lewat `packageManager` di `package.json`).
Tidak ada env var yang wajib diisi.

```bash
pnpm install
pnpm dev
```

| Perintah            | Kegunaan                                                        |
| ------------------- | --------------------------------------------------------------- |
| `pnpm dev`          | Server pengembangan                                             |
| `pnpm lint`         | ESLint                                                          |
| `pnpm typecheck`    | `tsc --noEmit`                                                  |
| `pnpm test`         | Unit test `lib/**/*.test.ts`                                    |
| `pnpm test:e2e`     | Tes browser (Playwright) terhadap build produksi; `pnpm build` dulu |
| `pnpm cek:audit`    | Celah keamanan di dependensi produksi                           |
| `pnpm build:cpanel` | Build produksi lalu rakit bundel cPanel di `deploy/`            |

Semuanya dijalankan otomatis di setiap pull request lewat `.github/workflows/ci.yml`.

## Struktur

```
app/                  Halaman. Satu folder per URL (produk/, portofolio/, artikel/[slug]/, ...)
app/arasi.css         Gaya komponen situs (tombol, kartu, header, slider), dipindah dari situs lama
app/globals.css       Tailwind dan token warna/ukuran teks dari desain Stitch
components/           Header, Footer, form kontak, slider, carousel, katalog, daftar proyek
lib/site.ts           Nama, kontak resmi, menu navigasi, pilihan "jenis kebutuhan" form
lib/produk.ts         Katalog barang di /produk
lib/portofolio.ts     Daftar proyek di /portofolio
lib/artikel.ts        Semua artikel (isi berupa HTML)
lib/slider.ts         Foto/video slider proyek otomasi
lib/kontak.ts         Perakitan email dari form kontak
public/assets/        Gambar dan video, path-nya sama dengan situs lama
scripts/              Perakit bundel cPanel dan server untuk tes browser
```

Gambar baru masuk ke `public/assets/img/` dan dirujuk dengan `/assets/img/...`.

Form kontak belum punya server penerima: tombol kirim membuka aplikasi email pengunjung
(`mailto:`) dengan pesan yang sudah terisi. Tombol "Minta penawaran" dan pilihan di
halaman Hubungi ikut mengisi form itu.

URL situs lama (`/produk.html`, `/artikel-<slug>.html`, dan sebagainya) diarahkan ke
alamat barunya di `next.config.ts`.

## Deploy

`.github/workflows/deploy.yml` jalan setiap push ke `main`: lint, tes, audit, build di
runner GitHub (RAM shared hosting tidak cukup untuk `next build`), kirim hasilnya lewat
rsync, salin berkas statis ke `public_html`, lalu restart Passenger dengan menyentuh
`tmp/restart.txt`. Hasilnya dikabarkan ke grup Telegram.

Secrets repo (Settings > Secrets and variables > Actions):

| Secret | Isi |
| --- | --- |
| `SSH_HOST` | IP server |
| `SSH_PORT` | Port SSH cPanel |
| `SSH_USERNAME` | Username cPanel |
| `SSH_PRIVATE_KEY` | Private key tanpa passphrase; public key-nya di-import dan di-Authorize di cPanel > SSH Access |
| `OPS_ALERT_WEBHOOK_URL` | Webhook grup Telegram, sama dengan repo client lain |

Variables repo: `NODE_APP_SIAP` (lihat di bawah) dan, kalau web root bukan `public_html`,
`DEPLOY_PATH`.

### Persiapan sekali di cPanel (sebelum deploy pertama)

Deploy tidak jalan sebelum Variable `NODE_APP_SIAP` diisi `true`, karena langkah deploy
membuang halaman HTML statis lama dari `public_html`. Urutannya:

1. cPanel > **Setup Node.js App** > Create Application: Node.js 24, Application mode
   `Production`, Application root `arasinusa`, Application URL `arasinusa.co.id`,
   Application startup file `server.js`.
2. Buka `public_html/.htaccess`. cPanel menambahkan blok Passenger di atas; aturan lama
   yang mengarahkan `/produk` ke `produk.html` dan `ErrorDocument 404 /index.html` boleh
   dihapus, aturan paksa HTTPS dan tanpa www dibiarkan.
3. Isi Variable `NODE_APP_SIAP` = `true`, lalu jalankan workflow Deploy (Actions >
   Deploy ke Niagahoster > Run workflow).

### Manual (File Manager)

`pnpm build:cpanel` menghasilkan `deploy/arasi-cpanel.zip`. Upload ke folder `arasinusa`,
Extract, lalu Restart di Setup Node.js App. Bundel yang dirakit di Windows tetap jalan
di server Linux karena situs ini tidak memakai paket berbinary (sharp sengaja tidak ikut).

## Pemantauan

Cek situs hidup (tiap 15 menit), link dan gambar rusak, serta masa berlaku domain
dijalankan dari repo [`Marlblue/website-ops`](https://github.com/Marlblue/website-ops),
bersama tiga situs lain, dan kabarnya masuk ke grup Telegram. UptimeRobot memantau
arasinusa.co.id tiap 5 menit. Repo ini cuma punya CI dan Deploy.

## Kontak resmi (dipakai di seluruh situs, sumbernya `lib/site.ts`)

- Email: admin@arasinusa.co.id
- Telepon: (021) 897 74919
- Kantor: Ruko Lafenza Villa Mutiara Cikarang 1 Blok R4 No.36
- Workshop: Kp. Nambo RT011/RW008, Sukasejati, Cikarang Selatan
