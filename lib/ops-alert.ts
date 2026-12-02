// Kabar kegagalan form ke grup ops (OPS_ALERT_WEBHOOK_URL), pola yang sama dengan nawwaf_friends,
// kalih-signature, dan sdbi. Tanpa ini kegagalan form cuma tertulis di log Passenger, yang baru
// terbaca kalau seseorang sengaja membukanya di cPanel. Kosong = fitur ini mati.
//
// Grup ops dipakai bersama semua situs, jadi yang dikirim ke sini hanya masalah teknis, tidak
// pernah isian pengunjung. Notifikasi lead lengkap untuk tim Arasi dikirim Apps Script ke chat
// Telegram mereka sendiri (scripts/apps-script/konsultasi-form.gs).
//
// Body-nya berisi `text` (Telegram & Slack) dan `content` (Discord).

// Kegagalan seperti secret yang tidak cocok berulang di tiap submit sampai diperbaiki; satu
// pesan per jam per jenis masalah cukup tanpa membuat grupnya dibisukan.
export const ALERT_INTERVAL_MS = 60 * 60 * 1000;

const WEBHOOK_TIMEOUT_MS = 5_000;

const lastSent = new Map<string, number>();

// Tanpa menunggu dan tanpa pernah melempar: pengunjung yang menunggu jawaban form tidak boleh
// ikut lambat atau gagal karena webhook. `next dev` tidak mengirim apa pun.
function postToWebhook(text: string): boolean {
  const url = process.env.OPS_ALERT_WEBHOOK_URL;
  if (!url || process.env.NODE_ENV === "development") return false;

  const body = `[arasinusa.co.id] ${text}`;
  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: body, content: body }),
    signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
  })
    .then((response) => {
      if (!response.ok) console.error(`[ops-alert] webhook membalas HTTP ${response.status}, pemberitahuan tidak terkirim`);
    })
    .catch((error: unknown) => {
      console.error(`[ops-alert] webhook tidak bisa dihubungi: ${error instanceof Error ? error.message : "network error"}`);
    });

  return true;
}

/** Peringatan masalah, paling sering sekali per ALERT_INTERVAL_MS untuk `key` yang sama. */
export function alertOps(key: string, message: string, now: number = Date.now()): boolean {
  const previous = lastSent.get(key);
  if (previous !== undefined && now - previous < ALERT_INTERVAL_MS) return false;
  if (!postToWebhook(message)) return false;

  lastSent.set(key, now);
  return true;
}
