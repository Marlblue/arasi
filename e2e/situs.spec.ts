import { expect, test } from "@playwright/test";

const halaman = ["/", "/solusi-industri", "/portofolio", "/produk", "/artikel", "/tentang-kami", "/hubungi"];

for (const path of halaman) {
  test(`${path} tampil tanpa error`, async ({ page }) => {
    const galat: string[] = [];
    page.on("pageerror", (e) => galat.push(e.message));
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    expect(galat).toEqual([]);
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

test("pilihan kebutuhan dari halaman Hubungi terbawa ke form", async ({ page }) => {
  await page.goto("/hubungi");
  await page.getByRole("link", { name: "Otomasi & Robotik" }).click();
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
