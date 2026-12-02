"use client";

import type { ReactNode } from "react";
import { EVENT_PENAWARAN, type DetailPenawaran } from "@/lib/kontak";

// Tombol "Minta penawaran"/"Konsultasi": loncat ke form kontak di bawah halaman sambil
// mengisi jenis kebutuhan dan baris pertama pesan, supaya pengunjung tinggal menambah detail.
export default function QuoteLink({
  quote,
  kategori,
  className,
  children,
}: DetailPenawaran & { className?: string; children: ReactNode }) {
  return (
    <a
      className={className}
      href="#kontak"
      onClick={() => {
        window.dispatchEvent(new CustomEvent<DetailPenawaran>(EVENT_PENAWARAN, { detail: { quote, kategori } }));
      }}
    >
      {children}
    </a>
  );
}
