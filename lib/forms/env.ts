// URL Apps Script sengaja server-only (tanpa prefix NEXT_PUBLIC_): hanya dipakai route handler
// di app/api, jadi tidak ikut ter-inline ke bundle browser. Diisi di env aplikasi Node.js di
// cPanel; langkah pasangnya ada di scripts/apps-script/konsultasi-form.gs.

/** Form konsultasi proyek (KontakSection) -> Sheet "Konsultasi" + notifikasi Telegram. */
export const KONSULTASI_SCRIPT_URL = process.env.KONSULTASI_SCRIPT_URL ?? "";

// Kata sandi bersama antara route handler dan Apps Script. Wajib sama persis dengan Script
// Property SHARED_SECRET; kalau kosong atau beda, Apps Script menolak semua kiriman.
export const FORMS_SHARED_SECRET = process.env.FORMS_SHARED_SECRET ?? "";

if (
  KONSULTASI_SCRIPT_URL &&
  !FORMS_SHARED_SECRET &&
  process.env.NODE_ENV === "production" &&
  process.env.NEXT_PHASE !== "phase-production-build"
) {
  console.error(
    "[forms] FORMS_SHARED_SECRET kosong: Apps Script akan menolak semua submit dengan \"unauthorized\". " +
      "Isi nilainya sama persis dengan Script Property SHARED_SECRET di project Apps Script.",
  );
}
