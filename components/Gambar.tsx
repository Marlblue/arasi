import type { ComponentProps } from "react";
import { sumberGambar } from "@/lib/gambar";

/**
 * <img> biasa yang mengirim varian WebP seukuran layar untuk gambar di public/assets/img.
 * `sizes` wajib: tanpa itu browser menganggap gambarnya selebar layar dan HP mengunduh ukuran
 * desktop untuk kartu kecil.
 */
export default function Gambar({
  src,
  alt,
  sizes,
  ...props
}: Omit<ComponentProps<"img">, "src" | "srcSet" | "alt" | "sizes"> & { src: string; alt: string; sizes: string }) {
  // sizes dan srcSet ditulis sebelum src: Safari mulai mengunduh begitu src terpasang.
  const s = sumberGambar(src);
  return <img {...props} alt={alt} sizes={sizes} srcSet={s.srcSet} src={s.src} />;
}
