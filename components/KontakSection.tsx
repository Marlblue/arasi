"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { SUBMISSION_ID_FIELD, newSubmissionId } from "@/lib/forms/submission-id";
import { HONEYPOT_FIELD } from "@/lib/forms/validate";
import { EVENT_PENAWARAN, kebutuhanDariUrl, kirimKonsultasi, mailtoKontak, type DetailPenawaran } from "@/lib/kontak";
import { kebutuhan, site } from "@/lib/site";

const tanpaLangganan = () => () => {};

export default function KontakSection() {
  const id = useId();
  const f = (n: string) => `${n}-${id}`;
  // Tombol kebutuhan di halaman Hubungi membuka beranda dengan ?kebutuhan=..., supaya
  // pengunjung dari bio media sosial tidak perlu memilih kategori dua kali. Dibaca dari
  // window, bukan useSearchParams, supaya halaman tetap di-prerender utuh tanpa Suspense.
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
      setPesan(`Mohon penawaran untuk: ${quote}\nJumlah / spesifikasi: `);
    };
    window.addEventListener(EVENT_PENAWARAN, isi);
    return () => window.removeEventListener(EVENT_PENAWARAN, isi);
  }, []);

  useEffect(() => {
    if (hasil && hasil !== "kirim") status.current?.focus();
  }, [hasil]);

  return (
    <section id="kontak" className="section bg-navy on-navy" aria-labelledby="kontak-judul">
      <div className="wrap grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5">
          <h2 id="kontak-judul" className="h-section">
            Diskusikan kebutuhan lini produksi Anda
          </h2>
          <p className="lede">
            Kirim gambar teknik, sampel, atau ringkasan masalah di lini. Tim engineering kami meninjau, lalu
            menjadwalkan survei ke pabrik bila diperlukan.
          </p>
          <dl className="mt-8 grid gap-5 text-[15px]">
            <div className="flex gap-3">
              <span className="material-symbols-outlined text-white/80 mt-0.5" aria-hidden="true">
                mail
              </span>
              <div>
                <dt className="sr-only">Email</dt>
                <dd>
                  <a className="font-semibold text-white underline-offset-4 hover:underline" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="material-symbols-outlined text-white/80 mt-0.5" aria-hidden="true">
                call
              </span>
              <div>
                <dt className="sr-only">Telepon</dt>
                <dd>
                  <a className="font-semibold text-white underline-offset-4 hover:underline" href={site.phoneHref}>
                    {site.phone}
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="material-symbols-outlined text-white/80 mt-0.5" aria-hidden="true">
                location_on
              </span>
              <div>
                <dt className="sr-only">Kantor</dt>
                <dd className="text-[#C9D3E3] leading-relaxed">{site.kantor}</dd>
              </div>
            </div>
          </dl>
        </div>
        <div className="lg:col-span-7">
          <form
            className="surface bg-white text-[#0F172A] rounded-lg p-6 md:p-8 grid gap-5"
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
              <h3 className="h-card">Form konsultasi proyek</h3>
              <p className="body-sm mt-1">
                Kolom bertanda <span className="text-[#CC0000] font-semibold">*</span> wajib diisi.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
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
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <button className="btn btn-primary" type="submit" disabled={hasil === "kirim"}>
                <span className="material-symbols-outlined" aria-hidden="true">
                  send
                </span>
                {hasil === "kirim" ? "Mengirim..." : "Kirim permintaan"}
              </button>
              <p className="body-sm">Permintaan langsung diterima tim engineering kami.</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
