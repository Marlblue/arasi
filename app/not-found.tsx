import type { Metadata } from "next";
import NotFoundView from "@/components/NotFoundView";
import SiteShell from "@/components/SiteShell";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: `Halaman tidak ditemukan | ${site.name}` };

// Harus tetap di akar app/: hanya file ini yang dipakai untuk URL yang tidak cocok rute mana pun,
// dan layout grup (site) tidak ikut dirender, jadi kerangkanya dipasang sendiri.
export default function NotFound() {
  return (
    <SiteShell>
      <NotFoundView />
    </SiteShell>
  );
}
