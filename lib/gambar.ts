import { TANGGA, varianGambar } from "./varianGambar";

const AWALAN = "/assets/img/";

/**
 * URL varian WebP untuk gambar di public/assets/img. Gambar yang belum punya varian (lupa
 * `pnpm images:variants`) atau dari luar folder itu dikembalikan apa adanya, supaya tetap tampil;
 * lib/gambar.test.ts yang menggagalkan CI-nya.
 */
export function sumberGambar(src: string): { src: string; srcSet?: string } {
  const f = src.startsWith(AWALAN) ? src.slice(AWALAN.length) : "";
  const varian = varianGambar[f];
  if (!varian) return { src };
  const [terbesar, lebarAsli, hash] = varian;
  const url = (l: number) => `/_img/w${l}/${f.replace(/\.\w+$/, ".webp")}?v=${hash}`;
  const lebar = TANGGA.filter((l) => l <= terbesar);
  return {
    src: url(terbesar),
    srcSet: lebar.map((l) => `${url(l)} ${l === terbesar ? lebarAsli : l}w`).join(", "),
  };
}

/** Satu URL untuk atribut `poster` video, yang tidak mengenal srcset. */
export function posterGambar(src: string): string {
  return sumberGambar(src).srcSet?.split(", ").find((s) => s.includes("/w800/"))?.split(" ")[0] ?? sumberGambar(src).src;
}
