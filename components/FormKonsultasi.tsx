"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { SUBMISSION_ID_FIELD, newSubmissionId } from "@/lib/forms/submission-id";
import { HONEYPOT_FIELD } from "@/lib/forms/validate";
import { EVENT_PENAWARAN, kebutuhanDariUrl, kirimKonsultasi, mailtoKontak, type DetailPenawaran } from "@/lib/kontak";
import { kebutuhan, site } from "@/lib/site";

const tanpaLangganan = () => () => {};

// Dipakai di bagian kontak tiap halaman dan di /hubungi. Lebar kolomnya berbeda jauh, jadi
// tata letak dua kolom mengikuti lebar form (container query), bukan lebar layar.
export default function FormKonsultasi({ judul: Judul = "h3" }: { judul?: "h2" | "h3" }) {
  const id = useId();
  const f = (n: string) => `${n}-${id}`;
  // Link lama ke /?kebutuhan=... (misalnya dari bio media sosial) langsung memilih kategori.
  // Dibaca dari window, bukan useSearchParams, supaya halaman tetap di-prerender utuh tanpa Suspense.
  const dariUrl = useSyncExternalStore(
    tanpaLangganan,
    () => kebutuhanDariUrl(window.location.search),
    () => null,
  );
  const [pilihan, setKategori] = useState<string | null>(null);
  const kategori = pilihan ?? dariUrl ?? kebutuhan[0];
  const [pesan, setPesan] = useState("");
  // "email" = Sheet belum dipasang, isi dibuka di aplikasi email pengunjung.
  const [hasil, setHasil] = useState<"" | "kirim" | "ok" | "email" | "gagal">("");
  const [galat, setGalat] = useState("");
  const status = useRef<HTMLDivElement>(null);
  // Satu penanda per isi form: kiriman ulang setelah timeout tidak menulis baris ganda di Sheet.
  const penanda = useRef("");

  useEffect(() => {
    const isi = (e: Event) => {
      const { quote, kategori: k } = (e as CustomEvent<DetailPenawaran>).detail;
      if (k) setKategori(k);
      // Kotak layanan di /hubungi hanya memilih kategori; pesan yang sudah diketik jangan ditimpa.
      if (quote) setPesan(`Mohon penawaran untuk: ${quote}\nJumlah / spesifikasi: `);
    };
    window.addEventListener(EVENT_PENAWARAN, isi);
    return () => window.removeEventListener(EVENT_PENAWARAN, isi);
  }, []);

  useEffect(() => {
    if (hasil && hasil !== "kirim") status.current?.focus();
  }, [hasil]);

  return (
    <form
      className="@container surface bg-white text-[#0F172A] rounded-lg p-6 md:p-8 grid gap-5"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        if (!form.reportValidity() || hasil === "kirim") return;
        const d = new FormData(form);
        d.set("kategori", kategori);
        d.set("pesan", pesan);
        penanda.current ||= newSubmissionId();
        d.set(SUBMISSION_ID_FIELD, penanda.current);
        setHasil("kirim");
        const jawab = await kirimKonsultasi(d);
        if (jawab.ok) {
          form.reset();
          setPesan("");
          penanda.current = "";
          setHasil("ok");
        } else if (jawab.belumSiap) {
          const ambil = (k: string) => String(d.get(k) ?? "");
          window.location.href = mailtoKontak({
            nama: ambil("nama"),
            perusahaan: ambil("perusahaan"),
            email: ambil("email"),
            telepon: ambil("telepon"),
            kategori,
            pesan,
          });
          setHasil("email");
        } else {
          setGalat(jawab.pesan);
          setHasil("gagal");
        }
      }}
    >
      <div>
        <Judul className="h-card">Form konsultasi proyek</Judul>
        <p className="body-sm mt-1">
          Kolom bertanda <span className="text-[#CC0000] font-semibold">*</span> wajib diisi.
        </p>
      </div>
      <div className="grid @md:grid-cols-2 gap-5">
        <div className="field">
          <label htmlFor={f("nama")}>
            Nama lengkap <span className="req">*</span>
          </label>
          <input id={f("nama")} name="nama" type="text" autoComplete="name" minLength={2} maxLength={80} required />
        </div>
        <div className="field">
          <label htmlFor={f("perusahaan")}>
            Perusahaan <span className="req">*</span>
          </label>
          <input id={f("perusahaan")} name="perusahaan" type="text" autoComplete="organization" minLength={2} maxLength={120} required />
        </div>
        <div className="field">
          <label htmlFor={f("email")}>
            Email kantor <span className="req">*</span>
          </label>
          <input id={f("email")} name="email" type="email" autoComplete="email" maxLength={120} required />
        </div>
        <div className="field">
          <label htmlFor={f("telepon")}>
            Telepon / WhatsApp <span className="req">*</span>
          </label>
          <input
            id={f("telepon")}
            name="telepon"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            pattern="[0-9+\(\)\s\-]{8,20}"
            placeholder="08xx xxxx xxxx"
            required
          />
        </div>
      </div>
      <div className="field">
        <label htmlFor={f("kategori")}>Jenis kebutuhan</label>
        <select id={f("kategori")} name="kategori" value={kategori} onChange={(e) => setKategori(e.target.value)}>
          {kebutuhan.map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor={f("pesan")}>
          Ringkasan kebutuhan <span className="req">*</span>
        </label>
        <textarea
          id={f("pesan")}
          name="pesan"
          rows={4}
          maxLength={3000}
          required
          value={pesan}
          onChange={(e) => setPesan(e.target.value)}
          placeholder="Proses, part, material, jumlah, atau masalah yang ingin diselesaikan."
        />
      </div>
      {/* Jebakan bot: tersembunyi dari pengunjung dan pembaca layar. */}
      <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div
        className={`form-status ${hasil === "gagal" ? "err" : "ok"}`}
        ref={status}
        role="status"
        tabIndex={-1}
        hidden={!hasil || hasil === "kirim"}
      >
        {hasil === "ok" && "Terima kasih, permintaan Anda sudah kami terima. Tim kami akan segera menghubungi Anda."}
        {hasil === "email" && "Aplikasi email Anda sedang dibuka dengan pesan yang sudah terisi. Kalau tidak terbuka, kirim langsung ke "}
        {hasil === "gagal" && `${galat} Bisa juga kirim langsung ke `}
        {(hasil === "email" || hasil === "gagal") && (
          <>
            <a className="underline font-semibold" href={`mailto:${site.email}`}>
              {site.email}
            </a>{" "}
            atau telepon {site.phone}.
          </>
        )}
      </div>
      <div className="flex flex-col @md:flex-row @md:items-center gap-4">
        <button className="btn btn-primary" type="submit" disabled={hasil === "kirim"}>
          <span className="material-symbols-outlined" aria-hidden="true">
            send
          </span>
          {hasil === "kirim" ? "Mengirim..." : "Kirim permintaan"}
        </button>
        <p className="body-sm">Permintaan langsung diterima tim engineering kami.</p>
      </div>
    </form>
  );
}
