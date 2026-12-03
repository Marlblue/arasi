"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { SUBMISSION_ID_FIELD, newSubmissionId } from "@/lib/forms/submission-id";
import { HONEYPOT_FIELD } from "@/lib/forms/validate";
import { EVENT_PENAWARAN, kebutuhanDariUrl, kirimKonsultasi, mailtoKontak, type DetailPenawaran } from "@/lib/kontak";
import { kebutuhan, site } from "@/lib/site";

const tanpaLangganan = () => () => {};

type Kolom = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

// Gelembung validasi bawaan browser berbahasa Inggris, hanya menunjuk satu kolom, lalu hilang
// sendiri. Pesan di bawah kolom tetap terlihat sampai diperbaiki dan menyebut caranya.
const pesanKosong: Record<string, string> = {
  nama: "Nama lengkap belum diisi.",
  perusahaan: "Nama perusahaan belum diisi.",
  email: "Email kantor belum diisi.",
  telepon: "Nomor telepon belum diisi.",
  pesan: "Ceritakan singkat kebutuhan Anda.",
};

function cekKolom(el: Kolom): string {
  const v = el.validity;
  if (v.valid) return "";
  if (v.valueMissing) return pesanKosong[el.name] ?? "Kolom ini belum diisi.";
  if (v.tooShort) return `Minimal ${(el as HTMLInputElement).minLength} huruf.`;
  if (v.typeMismatch) return "Format email belum benar, contoh: nama@perusahaan.co.id.";
  if (v.patternMismatch) return "Isi 8 sampai 20 angka; boleh memakai +, spasi, atau tanda hubung.";
  return el.validationMessage;
}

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
  const [galatKolom, setGalatKolom] = useState<Record<string, string>>({});
  const status = useRef<HTMLDivElement>(null);
  // Satu penanda per isi form: kiriman ulang setelah timeout tidak menulis baris ganda di Sheet.
  const penanda = useRef("");

  useEffect(() => {
    const isi = (e: Event) => {
      const { quote, kategori: k } = (e as CustomEvent<DetailPenawaran>).detail;
      if (k) setKategori(k);
      // Kotak layanan di /hubungi hanya memilih kategori; pesan yang sudah diketik jangan ditimpa.
      if (quote) {
        setPesan(`Mohon penawaran untuk: ${quote}\nJumlah / spesifikasi: `);
        // Pesan terisi lewat state, bukan ketikan, jadi onInput tidak sempat menghapus galatnya.
        setGalatKolom((g) => ({ ...g, pesan: "" }));
      }
    };
    window.addEventListener(EVENT_PENAWARAN, isi);
    return () => window.removeEventListener(EVENT_PENAWARAN, isi);
  }, []);

  useEffect(() => {
    if (hasil && hasil !== "kirim") status.current?.focus();
  }, [hasil]);

  // Props yang menghubungkan kolom dengan pesan galatnya untuk pembaca layar.
  const tandai = (n: string) => ({
    "aria-invalid": galatKolom[n] ? true : undefined,
    "aria-describedby": galatKolom[n] ? f(`${n}-galat`) : undefined,
  });
  const galatDi = (n: string) =>
    galatKolom[n] ? (
      <p className="field-err" id={f(`${n}-galat`)}>
        <span className="material-symbols-outlined" aria-hidden="true">
          error
        </span>
        {galatKolom[n]}
      </p>
    ) : null;

  return (
    <form
      className="@container surface form-konsultasi bg-white text-[#0F172A] p-6 md:p-8 grid gap-5"
      noValidate
      // Pesan galat yang sudah tampil ikut hilang begitu isinya benar, tanpa menunggu kirim ulang.
      onInput={(e) => {
        const el = e.target as Kolom;
        if (!galatKolom[el.name]) return;
        setGalatKolom((g) => ({ ...g, [el.name]: cekKolom(el) }));
      }}
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        if (hasil === "kirim") return;
        const salah: Record<string, string> = {};
        let pertama: Kolom | null = null;
        for (const el of Array.from(form.elements) as Kolom[]) {
          if (!el.name || !el.willValidate) continue;
          const m = cekKolom(el);
          if (m) {
            salah[el.name] = m;
            pertama ??= el;
          }
        }
        setGalatKolom(salah);
        if (pertama) {
          pertama.focus();
          return;
        }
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
          <input id={f("nama")} name="nama" {...tandai("nama")} type="text" autoComplete="name" minLength={2} maxLength={80} required />
          {galatDi("nama")}
        </div>
        <div className="field">
          <label htmlFor={f("perusahaan")}>
            Perusahaan <span className="req">*</span>
          </label>
          <input id={f("perusahaan")} name="perusahaan" {...tandai("perusahaan")} type="text" autoComplete="organization" minLength={2} maxLength={120} required />
          {galatDi("perusahaan")}
        </div>
        <div className="field">
          <label htmlFor={f("email")}>
            Email kantor <span className="req">*</span>
          </label>
          <input id={f("email")} name="email" {...tandai("email")} type="email" autoComplete="email" maxLength={120} required />
          {galatDi("email")}
        </div>
        <div className="field">
          <label htmlFor={f("telepon")}>
            Telepon / WhatsApp <span className="req">*</span>
          </label>
          <input
            id={f("telepon")}
            name="telepon"
            {...tandai("telepon")}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            pattern="[0-9+\(\)\s\-]{8,20}"
            placeholder="08xx xxxx xxxx"
            required
          />
          {galatDi("telepon")}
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
          {...tandai("pesan")}
          rows={4}
          maxLength={3000}
          required
          value={pesan}
          onChange={(e) => setPesan(e.target.value)}
          placeholder="Proses, part, material, jumlah, atau masalah yang ingin diselesaikan."
        />
        {galatDi("pesan")}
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
