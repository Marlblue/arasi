import { alertOps } from "../ops-alert";
import { postToAppsScript } from "./apps-script";
import { SUBMISSION_ID_FIELD, SUBMISSION_ID_PATTERN } from "./submission-id";
import { isBotSubmission, validateFields, type FieldRules } from "./validate";

// Diturunkan dari lib/forms/handler.ts nawwaf_friends, tanpa cookie halaman terima kasih:
// form arasi menampilkan pesan berhasilnya di tempat.

type HandlerOptions = {
  /** Prefix log server dan kunci rate limit per form. */
  label: string;
  scriptUrl: string;
  rules: FieldRules;
};

/** Kode jawaban saat URL Apps Script belum diisi: form di browser lalu memakai mailto. */
export const BELUM_SIAP = "belum-siap";

const MAX_BODY_BYTES = 64 * 1024;

// Rate limit sederhana di memori proses: cukup untuk menahan bot yang memukul endpoint
// berulang kali. Hilang saat server restart, dan itu tidak apa-apa.
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const hits = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, times] of hits) if (times.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(k);
  }
  return recent.length > RATE_MAX;
}

/**
 * IP pengirim menurut LiteSpeed di depan aplikasi: ruas TERAKHIR `X-Forwarded-For`, yang
 * ditambahkan proxy sendiri. Ruas sebelumnya dan `X-Real-IP` ditulis pengirim.
 *
 * Kebalikan dari nawwaf_friends dan kalih-signature (DomaiNesia), tempat logika ini disalin:
 * di sana X-Real-IP ditulis proxy. Diuji di produksi 3 Desember 2026: dengan X-Real-IP
 * palsu, atau X-Forwarded-For palsu saja, delapan kiriman berturut-turut lolos tanpa 429,
 * sedangkan tanpa header palsu kiriman keenam kena 429. Hosting Niagahoster ini tidak
 * memasang X-Real-IP sendiri dan tidak ada CDN di depannya. Kalau hosting atau CDN-nya
 * berubah, uji ulang dengan perintah di README (bagian Form konsultasi).
 */
export function clientIp(request: Request): string | null {
  const hops = (request.headers.get("x-forwarded-for") ?? "")
    .split(",")
    .map((hop) => hop.trim())
    .filter(Boolean);
  return hops.at(-1) ?? null;
}

// POST berisi FormData tidak butuh preflight CORS, jadi situs lain bisa memasang form
// tersembunyi yang mengirim ke sini. Origin yang tidak ada (curl/skrip) dibiarkan: shared
// secret dan rate limit yang mengurusnya.
function isCrossSiteRequest(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!host) return false;
  try {
    return new URL(origin).host !== host;
  } catch {
    return true;
  }
}

function jsonError(error: string, status: number, kode?: string): Response {
  return Response.json({ ok: false, error, ...(kode && { kode }) }, { status });
}

/**
 * Jenis kegagalan Apps Script dalam satu kata, ikut di jawaban 502. Log Passenger di hosting
 * hanya terbaca lewat SSH, jadi tanpa ini penyebab form gagal tidak bisa dicek dari luar.
 * Sengaja hanya kategori: alasan mentah bisa memuat potongan HTML atau URL script.
 */
export function kodeGagal(reason: string, timedOut?: boolean): string {
  if (timedOut) return "timeout";
  if (reason === "unauthorized" || reason === "busy") return reason;
  const http = /^HTTP (\d{3})$/.exec(reason);
  if (http) return `http-${http[1]}`;
  if (reason.startsWith("respons bukan JSON")) return "bukan-json";
  if (reason.startsWith("respons tidak terduga")) return "tak-terduga";
  return "jaringan";
}

/**
 * Tolak kiriman lintas situs, bot, dan yang terlalu sering, validasi ulang di server, lalu
 * teruskan hanya field yang dikenali ke Apps Script dan laporkan hasil sebenarnya ke client.
 */
export async function handleFormSubmission(request: Request, { label, scriptUrl, rules }: HandlerOptions): Promise<Response> {
  const declaredBytes = Number(request.headers.get("content-length"));
  if (Number.isFinite(declaredBytes) && declaredBytes > MAX_BODY_BYTES) {
    return jsonError("Data yang dikirim terlalu besar.", 413);
  }

  if (isCrossSiteRequest(request)) {
    console.warn(`[${label}] submit dari origin lain, ditolak`);
    return jsonError("Pengiriman ditolak.", 403);
  }

  // Sengaja tanpa alertOps: selama Sheet belum dipasang, form memang dirancang jatuh ke
  // mailto, jadi ini bukan kerusakan.
  if (!scriptUrl) return jsonError(BELUM_SIAP, 503);

  const ip = clientIp(request);
  if (ip && isRateLimited(`${label}:${ip}`)) {
    return jsonError("Terlalu banyak pengiriman. Coba lagi beberapa saat lagi.", 429);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return jsonError("Data yang dikirim tidak valid.", 400);
  }

  // Balas seolah berhasil supaya bot tidak tahu jebakannya ketahuan.
  if (isBotSubmission(form)) {
    console.warn(`[${label}] submit terjaring honeypot, diabaikan`);
    return Response.json({ ok: true });
  }

  const validation = validateFields(form, rules);
  if (!validation.ok) {
    console.warn(`[${label}] isian "${validation.field}" tidak lolos aturan server`);
    return Response.json(
      { ok: false, error: "Ada isian yang belum benar. Periksa kembali formulir Anda.", kolom: validation.field },
      { status: 400 },
    );
  }

  const fields = { ...validation.values };
  const submissionId = form.get(SUBMISSION_ID_FIELD);
  if (typeof submissionId === "string" && SUBMISSION_ID_PATTERN.test(submissionId)) {
    fields[SUBMISSION_ID_FIELD] = submissionId;
  }

  const result = await postToAppsScript(scriptUrl, fields);
  if (!result.ok) {
    console.error(`[${label}] gagal meneruskan ke Apps Script: ${result.reason}`);
    alertOps(
      `simpan-gagal:${label}`,
      result.timedOut
        ? `Form "${label}": Apps Script tidak menjawab dalam batas waktu, pengunjung melihat pesan gagal. ` +
            `Barisnya kemungkinan TETAP tersimpan (eksekusinya tidak ikut berhenti), cek Sheet dulu.`
        : `Form "${label}" GAGAL menyimpan ke Sheet: ${result.reason}. Pengunjung melihat pesan gagal. ` +
            `Kalau alasannya "unauthorized", FORMS_SHARED_SECRET dan Script Property SHARED_SECRET tidak sama.`,
    );
    return jsonError(
      "Pengiriman gagal diproses. Silakan coba lagi, atau hubungi kami lewat email atau telepon.",
      502,
      kodeGagal(result.reason, result.timedOut),
    );
  }
  if (result.telegramFailed) {
    console.error(`[${label}] tersimpan di Sheet, tapi notifikasi Telegram-nya gagal`);
    alertOps(`notif-gagal:${label}`, `Form "${label}" tersimpan di Sheet, tapi notifikasi Telegram ke tim Arasi GAGAL. Cek token bot dan chat ID di Script Properties.`);
  }

  return Response.json({ ok: true });
}
