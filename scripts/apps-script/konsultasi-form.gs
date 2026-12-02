/**
 * Apps Script untuk form konsultasi proyek di arasinusa.co.id (components/KontakSection.tsx).
 * Dipanggil oleh app/api/konsultasi/route.ts (bukan langsung dari browser). Setiap kiriman
 * ditulis ke tab "Konsultasi", lalu dikabarkan ke chat Telegram tim Arasi.
 *
 * Cara pasang:
 * 1. Buat Google Sheet baru (akun Google tim Arasi), lalu Extensions > Apps Script. Hapus isi
 *    Code.gs dan tempel seluruh berkas ini.
 * 2. Buat bot Telegram: chat @BotFather, kirim /newbot, ikuti langkahnya, salin token-nya.
 *    Masukkan bot itu ke grup Telegram tim Arasi (atau chat langsung bot-nya), kirim satu
 *    pesan apa saja di grup, lalu buka
 *      https://api.telegram.org/bot<TOKEN>/getUpdates
 *    dan salin angka "chat":{"id": ...}. ID grup diawali tanda minus.
 *    PENTING: isi notifikasi memuat nama, email, dan nomor pengunjung. Pakai chat khusus tim
 *    Arasi, jangan grup ops bersama (OPS_ALERT_WEBHOOK_URL).
 * 3. Project Settings (ikon gerigi) > Script properties > Add script property:
 *      SHARED_SECRET      = teks acak panjang, sama persis dengan FORMS_SHARED_SECRET di env
 *                           aplikasi Node.js di cPanel.
 *      TELEGRAM_BOT_TOKEN = token dari langkah 2.
 *      TELEGRAM_CHAT_ID   = chat ID dari langkah 2.
 *    Ketiganya sengaja tidak ditulis di berkas ini: repo arasi publik.
 * 4. Pilih fungsi cobaTelegram di dropdown, Run, setujui izinnya. Pesan uji harus masuk ke
 *    chat. Kalau tidak, lihat Execution log.
 * 5. Deploy > New deployment > Select type: Web app.
 *      Execute as: Me
 *      Who has access: Anyone
 *    Salin URL yang berakhiran /exec ke KONSULTASI_SCRIPT_URL di env aplikasi Node.js di
 *    cPanel, isi juga FORMS_SHARED_SECRET, lalu Restart aplikasinya. Selama
 *    KONSULTASI_SCRIPT_URL kosong, form tetap membuka aplikasi email pengunjung (mailto).
 * 6. Setiap kali berkas ini diubah: tempel ulang, lalu Deploy > Manage deployments > Edit >
 *    Version: New version. Tanpa itu URL /exec tetap menjalankan versi lama.
 *
 * Tab "Konsultasi" dan baris judulnya dibuat otomatis saat kiriman pertama.
 */

var SHEET_NAME = "Konsultasi";

function doPost(e) {
  if (isUnauthorized(e)) return json({ status: "error", error: "unauthorized" });

  var p = (e && e.parameter) || {};
  var row = {
    nama: p.nama || "",
    perusahaan: p.perusahaan || "",
    email: p.email || "",
    telepon: p.telepon || "",
    kategori: p.kategori || "",
    pesan: p.pesan || "",
  };

  var saved = saveOnce(p, function () {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Timestamp", "Nama", "Perusahaan", "Email", "Telepon/WhatsApp", "Jenis kebutuhan", "Ringkasan kebutuhan", "Status"]);
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([
      new Date(),
      safeCell(row.nama),
      safeCell(row.perusahaan),
      safeCell(row.email),
      safeCell(row.telepon),
      safeCell(row.kategori),
      safeCell(row.pesan),
      "Baru",
    ]);
  });

  if (saved === "busy") return json({ status: "error", error: "busy" });
  // Kiriman ulang dengan penanda yang sama: barisnya sudah ada dan Telegram sudah dikabari.
  if (saved === "duplicate") return json({ status: "ok", duplicate: true });

  // Dikirim setelah baris tersimpan dan di luar kunci. Kegagalannya tidak membatalkan submit,
  // tapi dilaporkan ke server lewat field "telegram".
  var telegram = kirimTelegram(pesanLead(row));
  return json({ status: "ok", telegram: telegram });
}

/** Isi notifikasi: cukup untuk langsung menindaklanjuti tanpa membuka Sheet. */
function pesanLead(row) {
  var wa = row.telepon.replace(/\D/g, "").replace(/^0/, "62");
  var ringkas = row.pesan.length > 800 ? row.pesan.slice(0, 800) + "..." : row.pesan;
  return (
    "Lead baru dari arasinusa.co.id\n\n" +
    "Nama: " + row.nama + "\n" +
    "Perusahaan: " + row.perusahaan + "\n" +
    "Email: " + row.email + "\n" +
    "Telepon/WA: " + row.telepon + "\n" +
    "Kebutuhan: " + row.kategori + "\n\n" +
    ringkas + "\n\n" +
    (wa ? "Balas via WhatsApp: https://wa.me/" + wa + "\n" : "") +
    "Sheet: " + SpreadsheetApp.getActiveSpreadsheet().getUrl()
  );
}

/**
 * Kirim teks polos ke chat Telegram tim Arasi lewat Bot API. Tanpa parse_mode supaya isian
 * pengunjung yang berisi tanda <, *, atau _ tidak merusak format atau ditolak Telegram.
 * Tidak pernah melempar.
 */
function kirimTelegram(text) {
  var props = PropertiesService.getScriptProperties();
  var token = props.getProperty("TELEGRAM_BOT_TOKEN") || "";
  var chatId = props.getProperty("TELEGRAM_CHAT_ID") || "";
  if (!token || !chatId) return "not-configured";
  try {
    var response = UrlFetchApp.fetch("https://api.telegram.org/bot" + token + "/sendMessage", {
      method: "post",
      contentType: "application/json",
      payload: JSON.stringify({ chat_id: chatId, text: text.slice(0, 4000), disable_web_page_preview: true }),
      muteHttpExceptions: true,
    });
    if (response.getResponseCode() < 300) return "sent";
    Logger.log("Telegram membalas " + response.getResponseCode() + ": " + response.getContentText());
    return "failed";
  } catch (err) {
    Logger.log("Gagal kirim ke Telegram: " + err);
    return "failed";
  }
}

/** Jalankan dari editor untuk memastikan token dan chat ID benar. */
function cobaTelegram() {
  var hasil = kirimTelegram("Uji notifikasi form konsultasi arasinusa.co.id. Kalau pesan ini masuk, notifikasi lead sudah siap.");
  Logger.log("Hasil: " + hasil);
  return hasil;
}

/* ---------- Blok bersama: sama dengan scripts/apps-script/*.gs di nawwaf_friends ---------- */

function json(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Secret disimpan di Script Properties, bukan di berkas ini, karena berkas .gs ikut ter-commit
 * ke repo. Properti yang kosong menolak semua kiriman: lebih baik form gagal dan ketahuan
 * daripada URL /exec menerima tulisan siapa saja.
 */
function isUnauthorized(e) {
  var secret = PropertiesService.getScriptProperties().getProperty("SHARED_SECRET") || "";
  if (!secret) return true;
  return !e || !e.parameter || !tokenMatches(e.parameter.token, secret);
}

/** Perbandingan yang lamanya tidak bergantung pada isi secret. */
function tokenMatches(candidate, secret) {
  if (typeof candidate !== "string" || secret.length === 0) return false;
  var diff = candidate.length ^ secret.length;
  for (var i = 0; i < candidate.length; i++) {
    diff |= candidate.charCodeAt(i) ^ secret.charCodeAt(i % secret.length);
  }
  return diff === 0;
}

/**
 * Isian yang diawali =, +, -, @ akan dibaca Sheets sebagai formula (formula injection).
 * Apostrof di depan membuatnya tersimpan sebagai teks biasa. Nomor "+62..." ikut terlindungi
 * dengan cara yang sama, jadi tidak berubah jadi angka.
 */
var RISKY_FIRST_CHARS = ["=", "+", "-", "@", "\t", "\r"];

function safeCell(value) {
  var text = value === null || value === undefined ? "" : String(value);
  return RISKY_FIRST_CHARS.indexOf(text.charAt(0)) >= 0 ? "'" + text : text;
}

/**
 * Menjalankan `save` paling banyak sekali per submissionId. Route handler bisa menyerah
 * menunggu sementara script ini tetap menulis barisnya; kiriman ulang dengan penanda yang sama
 * tidak ditulis dua kali. Kuncinya juga mencegah dua kiriman pertama sama-sama menulis judul.
 */
function saveOnce(params, save) {
  var candidate = typeof params.submissionId === "string" ? params.submissionId : "";
  var id = /^[0-9a-f-]{36}$/.test(candidate) ? candidate : "";
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) return "busy";
  try {
    var cache = CacheService.getScriptCache();
    if (id && cache.get("submission:" + id)) return "duplicate";
    save();
    if (id) cache.put("submission:" + id, "1", 21600);
    return "saved";
  } finally {
    lock.releaseLock();
  }
}
