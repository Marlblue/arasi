import { expect, test } from "./bantu";

const halaman = ["/", "/solusi-industri", "/portofolio", "/produk", "/artikel", "/tentang-kami", "/hubungi"];

for (const path of halaman) {
  test(`${path} tampil tanpa error`, async ({ page }) => {
    const galat: string[] = [];
    page.on("pageerror", (e) => galat.push(e.message));
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    expect(galat).toEqual([]);
    // Canonical per halaman, bukan di layout: di layout semua halaman akan menunjuk ke beranda.
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(new URL(canonical ?? "").pathname).toBe(path);
  });
}

test("URL situs lama diarahkan ke alamat baru", async ({ request }) => {
  for (const [lama, baru] of [
    ["/produk.html", "/produk"],
    ["/artikel-pick-to-light.html", "/artikel"],
    ["/artikel-pick-to-light", "/artikel"],
  ]) {
    const res = await request.get(lama, { maxRedirects: 0 });
    expect(res.status(), lama).toBe(308);
    expect(new URL(res.headers().location, "http://x").pathname, lama).toBe(baru);
  }
});

test("katalog produk: filter dan pencarian", async ({ page }) => {
  await page.goto("/produk");
  await page.getByRole("button", { name: /^Pneumatik/ }).click();
  await expect(page.locator("#konten ul.grid > li")).toHaveCount(4);
  await page.getByRole("button", { name: /^Semua/ }).click();
  await page.locator("#cari-produk").fill("festo");
  await expect(page.locator("#konten ul.grid > li")).toHaveCount(1);
});

test("tombol penawaran mengisi form kontak", async ({ page }) => {
  await page.goto("/produk");
  await page.getByRole("link", { name: /Tanya harga/ }).first().click();
  await expect(page.locator("#kontak select")).toHaveValue("Pengadaan Produk / Suku Cadang");
  await expect(page.locator("#kontak textarea")).toHaveValue(/^Mohon penawaran untuk: Schneider Electric/);
});

test("kotak layanan di halaman Hubungi memilih kebutuhan di form yang sama", async ({ page }) => {
  await page.goto("/hubungi");
  // Form paling atas (permintaan client): di atas daftar tautan dan kotak layanan.
  const atasForm = (await page.locator("#kontak").boundingBox())?.y ?? Infinity;
  const atasKotak = (await page.locator(".lt-boxes").boundingBox())?.y ?? -Infinity;
  expect(atasForm).toBeLessThan(atasKotak);
  await page.getByRole("link", { name: "Otomasi & Robotik" }).click();
  await expect(page).toHaveURL(/\/hubungi#kontak$/);
  await expect(page.locator("#kontak select")).toHaveValue("Otomasi & Integrasi Robotik");
});

test("link lama ?kebutuhan= tetap memilih kategori", async ({ page }) => {
  await page.goto("/?kebutuhan=Otomasi%20%26%20Integrasi%20Robotik#kontak");
  await expect(page.locator("#kontak select")).toHaveValue("Otomasi & Integrasi Robotik");
});

test("Studio Sanity tampil tanpa kerangka situs", async ({ page }) => {
  await page.goto("/studio");
  await expect(page.locator("header nav")).toHaveCount(0);
});

test("artikel yang tidak ada membalas 404 dengan kerangka situs", async ({ page }) => {
  const res = await page.goto("/artikel/tidak-ada");
  expect(res?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveText("Halaman tidak ditemukan");
  await expect(page.locator("#konten")).toHaveCount(1);
});

// Di HP tombol header tersembunyi, jadi yang diklik versi di dalam menu.
async function klikDiskusikan(page: import("@playwright/test").Page) {
  const header = page.locator("header .header-cta");
  if (!(await header.isVisible())) await page.locator(".menu-toggle").click();
  await page.locator("header").getByRole("link", { name: "Diskusikan Proyek" }).filter({ visible: true }).click();
}

test("Diskusikan Proyek di header membuka halaman Hubungi", async ({ page }) => {
  await page.goto("/produk");
  await klikDiskusikan(page);
  await expect(page).toHaveURL(/\/hubungi$/);
});

async function isiForm(page: import("@playwright/test").Page) {
  const form = page.locator("#kontak form");
  await form.getByLabel(/Nama lengkap/).fill("Budi Santoso");
  await form.getByLabel(/Perusahaan/).fill("PT Contoh");
  await form.getByLabel(/Email kantor/).fill("budi@contoh.co.id");
  await form.getByLabel(/Telepon/).fill("0812 3456 7890");
  await form.getByLabel(/Ringkasan kebutuhan/).fill("Jig untuk tiga varian part.");
  await form.getByRole("button", { name: /Kirim permintaan/ }).click();
}

for (const url of ["/produk", "/hubungi"]) {
  test(`form konsultasi di ${url} terkirim ke server dan memberi tahu pengunjung`, async ({ page }) => {
    let dikirim: string | null = null;
    await page.route("**/api/konsultasi", (route) => {
      dikirim = route.request().postData();
      return route.fulfill({ json: { ok: true } });
    });
    await page.goto(url);
    await isiForm(page);
    await expect(page.locator("#kontak [role=status]")).toContainText("sudah kami terima");
    expect(dikirim).toContain("PT Contoh");
  });
}

test("form konsultasi gagal: pesan server dan kontak cadangan tampil", async ({ page }) => {
  await page.route("**/api/konsultasi", (route) =>
    route.fulfill({ status: 502, json: { ok: false, error: "Pengiriman gagal diproses." } }),
  );
  await page.goto("/produk");
  await isiForm(page);
  const status = page.locator("#kontak [role=status]");
  await expect(status).toContainText("Pengiriman gagal diproses.");
  await expect(status.getByRole("link", { name: "admin@arasinusa.co.id" })).toBeVisible();
});

test("slider pick to light dimulai dari kondisi sebelum", async ({ page }) => {
  await page.goto("/portofolio");
  const slide = page.locator("#pick-to-light .slide").first();
  await expect(slide.locator(".sl-tag")).toHaveText("Before");
  await expect(slide.locator("img")).toHaveAttribute("src", /ptl-after\.jpg$/);
});
