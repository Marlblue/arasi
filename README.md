# PT Arasi Nusantara Perkasa

Situs company profile [arasinusa.co.id](https://arasinusa.co.id): jig & fixture,
machining, fabrikasi, integrasi otomasi, dan general supply industri di Cikarang.

Next.js 16 (App Router) + Tailwind CSS 4, artikel dikelola lewat Sanity CMS. Dihosting di Niagahoster sebagai aplikasi
Node.js di cPanel (Passenger), bukan Vercel. Deploy otomatis setiap push ke `main`.
Stack dan cara deploy-nya sama dengan nawwaf_friends, kalih-signature, dan sdbi.

Sampai Desember 2026 situs ini berupa HTML statis yang dirakit skrip Python (`_src/`,
`website/`). Isinya dipindah apa adanya ke Next; riwayatnya masih ada di git.

## Menjalankan secara lokal

Butuh Node 24 dan pnpm (versinya dikunci lewat `packageManager` di `package.json`).
Tanpa env var pun situs jalan; hanya /artikel yang tampil "artikel sedang disiapkan".
Untuk membaca artikel dari Sanity, isi `.env.local`:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=...
NEXT_PUBLIC_SANITY_DATASET=production
```

```bash
pnpm install
pnpm dev
```

| Perintah            | Kegunaan                                                        |
| ------------------- | --------------------------------------------------------------- |
| `pnpm dev`          | Server pengembangan                                             |
| `pnpm lint`         | ESLint                                                          |
| `pnpm typecheck`    | `tsc --noEmit`                                                  |
| `pnpm test`         | Unit test di `lib/`, `app/`, dan `scripts/`                     |
| `pnpm test:e2e`     | Tes browser (Playwright) terhadap build produksi; `pnpm build` dulu |
| `pnpm cek:audit`    | Audit dependensi yang melayani pengunjung saja, bukan pohon Sanity |
| `pnpm build:cpanel` | Build produksi lalu rakit bundel cPanel di `deploy/`            |

Semuanya dijalankan otomatis di setiap pull request lewat `.github/workflows/ci.yml`.

## Struktur

```
app/(site)/           Halaman situs. Satu folder per URL (produk/, portofolio/, artikel/[slug]/, ...)
app/studio/           Sanity Studio di /studio, sengaja di luar (site) supaya tanpa header/footer
app/api/revalidate/   Webhook Sanity: artikel yang baru dipublish langsung tampil
app/arasi.css         Gaya komponen situs (tombol, kartu, header, slider), dipindah dari situs lama
app/globals.css       Tailwind dan token warna/ukuran teks dari desain Stitch
components/           Header, Footer, form kontak, slider, carousel, katalog, daftar proyek
lib/site.ts           Nama, kontak resmi, menu navigasi, pilihan "jenis kebutuhan" form
lib/produk.ts         Katalog barang di /produk
lib/portofolio.ts     Daftar proyek di /portofolio
lib/sanity/           Client, query GROQ, dan helper gambar Sanity
sanity/schemaTypes/   Skema dokumen artikel di Studio
lib/slider.ts         Foto/video slider proyek otomasi
lib/kontak.ts         Perakitan email dari form kontak
public/assets/        Gambar dan video, path-nya sama dengan situs lama
scripts/              Perakit bundel cPanel, gerbang audit, backup Sanity, server tes browser
```

Gambar baru masuk ke `public/assets/img/` dan dirujuk dengan `/assets/img/...` lewat
`components/Gambar.tsx`. Sesudahnya jalankan `pnpm images:variants` dan commit hasilnya
(`public/_img/` dan `lib/varianGambar.ts`).

Form kontak dikirim ke `/api/konsultasi`, yang meneruskannya ke Google Sheet dan Telegram
tim (lihat bagian form di bawah). Selama `KONSULTASI_SCRIPT_URL` belum diisi di server,
tombol kirim membuka aplikasi email pengunjung (`mailto:`) dengan pesan yang sudah terisi.
Tombol "Minta penawaran" dan kotak layanan di halaman Hubungi ikut mengisi form itu. Di
halaman Hubungi, form-nya ada paling atas, tepat di bawah logo.

URL situs lama (`/produk.html`, `/tentang.html`, dan sebagainya) diarahkan ke alamat
barunya di `next.config.ts`. Artikel situs lama adalah contoh dari draf desain dan sudah
dihapus; alamat `/artikel-<slug>.html` diarahkan ke `/artikel`.

## Artikel (Sanity)

Sama seperti nawwaf_friends, kalih-signature, dan sdbi. Editor membuka **/studio** di
situs ini. Webhook Sanity memanggil `/api/revalidate` setiap artikel dipublish, jadi
tulisan baru langsung tampil tanpa deploy ulang (lihat komentar di
`app/api/revalidate/route.ts`). Selama `NEXT_PUBLIC_SANITY_PROJECT_ID` kosong, /artikel
tampil "artikel sedang disiapkan" dan bagian artikel di beranda disembunyikan.

Menyiapkan project Sanity (sekali):

1. Project-nya `p81y3o8o` (dibuat 2 Desember 2026 lewat sanity.io/manage). Untuk situs baru:
   `pnpm exec sanity login`, lalu `pnpm exec sanity init --bare` untuk membuat project
   baru dengan dataset `production` (public). Catat Project ID-nya.
2. `gh variable set NEXT_PUBLIC_SANITY_PROJECT_ID --body <id>` dan
   `gh variable set NEXT_PUBLIC_SANITY_DATASET --body production`.
3. CORS supaya Studio bisa login: `pnpm exec sanity cors add https://arasinusa.co.id --credentials`
   (dan `http://localhost:3000 --credentials` untuk lokal).
4. Webhook di sanity.io/manage > API > Webhooks: URL `https://arasinusa.co.id/api/revalidate`,
   filter `_type == "article"`, trigger create/update/delete, dengan secret acak. Secret
   yang sama diisi sebagai `SANITY_REVALIDATE_SECRET` di cPanel > Setup Node.js App, lalu
   Restart.
5. Undang penulis di sanity.io/manage > Members, lalu push apa saja ke `main` (atau
   jalankan ulang Deploy) supaya Project ID ikut ter-build.

## Form konsultasi -> Google Sheet + Telegram

Form di bawah setiap halaman (`components/KontakSection.tsx`) dikirim ke `/api/konsultasi`, yang
meneruskannya ke Apps Script. Apps Script menulis ke tab "Konsultasi" di Sheet tim Arasi lalu
mengabarkan lead ke grup Telegram mereka. Langkah pasang lengkap ada di bagian atas
`scripts/apps-script/konsultasi-form.gs`.

Env aplikasi Node.js di cPanel (dan `.env.local` untuk mencoba di laptop):

```
KONSULTASI_SCRIPT_URL=https://script.google.com/macros/s/.../exec
FORMS_SHARED_SECRET=...   # sama persis dengan Script Property SHARED_SECRET
OPS_ALERT_WEBHOOK_URL=... # sama dengan secret GitHub bernama sama
```

`OPS_ALERT_WEBHOOK_URL` di cPanel terpisah dari secret GitHub-nya: secret GitHub cuma dipakai
deploy.yml. Tanpa env ini di cPanel, kabar form gagal simpan dan error server
(`instrumentation.ts`) cuma tertulis di log Passenger, tanpa peringatan apa pun.

Nama secret-nya beda di dua tempat, nilainya sama: `FORMS_SHARED_SECRET` di cPanel,
`SHARED_SECRET` di Script properties Apps Script. Kalau form gagal, jawaban `/api/konsultasi`
memuat `kode` (`unauthorized` berarti kedua nilai itu tidak sama, atau nama properti di Apps
Script salah).

Batas lajunya 5 kiriman per 10 menit per IP, dan IP-nya dibaca dari ruas terakhir
`X-Forwarded-For` (lihat `clientIp` di `lib/forms/handler.ts`). Setelah pindah hosting atau
memasang CDN, uji ulang. Kiriman kosong ini ditolak validasi, jadi tidak ada yang masuk ke
Sheet:

```bash
for i in 1 2 3 4 5 6 7 8; do curl -s -o /dev/null -w "%{http_code} " -X POST https://arasinusa.co.id/api/konsultasi -H "X-Real-IP: 10.2.$i.1" -H "X-Forwarded-For: 10.3.$i.1" -F x=1; done
```

Hasil yang benar: lima `400` lalu `429`. Delapan `400` berarti batas lajunya bisa dilewati
dengan header karangan.

Selama `KONSULTASI_SCRIPT_URL` kosong, form membuka aplikasi email pengunjung (`mailto:`).
Token bot dan chat ID Telegram disimpan di Script Properties, tidak di repo ini. Kiriman dari
`pnpm dev` ikut masuk ke Sheet dan Telegram yang sungguhan.

Backup: `.github/workflows/sanity-backup.yml` menyalin dokumen setiap hari jam 03.30 WIB
(disimpan 90 hari) dan gambarnya tiap tanggal 1 (35 hari). Cara memulihkan sama dengan README nawwaf_friends, bagian Backup.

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
| `SSH_KNOWN_HOSTS` | Opsional tapi disarankan: keluaran `ssh-keyscan -4 -p <port> <host>` yang dicocokkan dengan sidik jari di cPanel > SSH Access. Tanpa ini host key diterima apa adanya setiap deploy |

Versi baru dirakit di `~/arasinusa.incoming`, lalu ditukar dengan `~/arasinusa`; versi
sebelumnya disimpan sebagai `~/arasinusa.previous`. Kalau situs tidak membalas setelah
restart, workflow menukarnya balik sendiri dan build yang gagal disimpan sebagai
`~/arasinusa.gagal` untuk diperiksa. Rollback manual (misalnya bug yang baru ketahuan
setelah deploy hijau):
`cd ~ && rm -rf arasinusa.gagal && mv arasinusa arasinusa.gagal && mv arasinusa.previous arasinusa && touch arasinusa/tmp/restart.txt`.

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
