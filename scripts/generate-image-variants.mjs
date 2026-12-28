// Membuat salinan WebP gambar public/assets/img dalam beberapa lebar, dipakai components/Gambar.tsx.
// Dijalankan di laptop dan hasilnya di-commit, karena optimizer gambar Next tidak boleh jalan di
// hosting (proses sharp-nya memicu 508, lihat next.config.ts). Pola yang sama dengan sdbi dan
// nawwaf_friends.
//
// Hasil: public/_img/w<lebar>/<path di assets/img>.webp dan manifes lib/varianGambar.ts.
// Pemakaian: pnpm images:variants, setiap menambah atau mengganti gambar.
import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SUMBER = path.join(process.cwd(), "public", "assets", "img");
const HASIL = path.join(process.cwd(), "public", "_img");
const MANIFES = path.join(process.cwd(), "lib", "varianGambar.ts");

// Sedikit anak tangga saja: tiap lebar berarti seratusan berkas di jatah inode hosting.
const TANGGA = [256, 480, 800, 1200, 1600];
const KUALITAS = 80;

const semua = (await fs.readdir(SUMBER, { recursive: true }))
  .map((f) => f.split(path.sep).join("/"))
  .filter((f) => /\.(jpe?g|png)$/i.test(f))
  .sort();

// Folder ini seluruhnya buatan skrip ini, jadi dibuat ulang dari nol supaya varian dari gambar
// yang sudah dihapus tidak tertinggal.
await fs.rm(HASIL, { recursive: true, force: true });

const manifes = {};
for (const f of semua) {
  const buf = await fs.readFile(path.join(SUMBER, f));
  const { width } = await sharp(buf).metadata();
  // Anak tangga pertama yang selebar sumbernya atau lebih tetap dibuat, seukuran sumbernya:
  // tanpa itu gambar kecil tidak punya versi WebP.
  const batas = TANGGA.findIndex((l) => l >= width);
  const lebar = batas === -1 ? TANGGA : TANGGA.slice(0, batas + 1);
  for (const l of lebar) {
    const tujuan = path.join(HASIL, `w${l}`, f.replace(/\.\w+$/, ".webp"));
    await fs.mkdir(path.dirname(tujuan), { recursive: true });
    await sharp(buf).resize(l, null, { withoutEnlargement: true }).webp({ quality: KUALITAS }).toFile(tujuan);
  }
  // Hash sumber dipasang sebagai ?v=: varian di-cache setahun, jadi gambar yang diganti dengan
  // nama sama butuh URL baru.
  manifes[f] = [lebar.at(-1), Math.min(width, lebar.at(-1)), createHash("sha1").update(buf).digest("hex").slice(0, 8)];
}

await fs.writeFile(
  MANIFES,
  `// DIBUAT OTOMATIS oleh scripts/generate-image-variants.mjs. Jangan diedit tangan.

export const TANGGA = [${TANGGA.join(", ")}] as const;

/** Path di public/assets/img -> [anak tangga terbesar, lebar asli berkas di anak tangga itu, hash sumber]. */
export const varianGambar: Record<string, readonly [number, number, string]> = {
${Object.entries(manifes)
  .map(([f, v]) => `  ${JSON.stringify(f)}: ${JSON.stringify(v).replaceAll(",", ", ")},`)
  .join("\n")}
};
`,
);
console.log(`OK ${semua.length} gambar`);
