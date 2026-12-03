import assert from "node:assert/strict";
import { afterEach, before, beforeEach, describe, it } from "node:test";

// env.ts membaca process.env saat diimpor, jadi secret dipasang sebelum modulnya dimuat.
process.env.FORMS_SHARED_SECRET = "rahasia-uji";
let handleFormSubmission: typeof import("./handler").handleFormSubmission;
let RULES_KONSULTASI: typeof import("./konsultasi").RULES_KONSULTASI;
before(async () => {
  ({ handleFormSubmission } = await import("./handler"));
  ({ RULES_KONSULTASI } = await import("./konsultasi"));
});

const SCRIPT = "https://script.google.com/macros/s/uji/exec";

let jawabanScript: () => Response;
let keScript: URLSearchParams[];
const fetchAsli = globalThis.fetch;
beforeEach(() => {
  jawabanScript = () => Response.json({ status: "ok", telegram: "sent" });
  keScript = [];
  globalThis.fetch = async (url, init) => {
    if (String(url) === SCRIPT) keScript.push(init?.body as URLSearchParams);
    return jawabanScript();
  };
});
afterEach(() => {
  globalThis.fetch = fetchAsli;
});

const ISIAN = {
  nama: "Budi Santoso",
  perusahaan: "PT Contoh",
  email: "budi@contoh.co.id",
  telepon: "0812 3456 7890",
  kategori: "Jig & Fixture Custom",
  pesan: "Jig untuk tiga varian part.",
};

let nomorIp = 0;
function kirim(isian: Record<string, string>, { scriptUrl = SCRIPT, headers = {} }: { scriptUrl?: string; headers?: Record<string, string> } = {}) {
  const body = new FormData();
  for (const [k, v] of Object.entries(isian)) body.set(k, v);
  const request = new Request("https://arasinusa.co.id/api/konsultasi", {
    method: "POST",
    body,
    headers: { host: "arasinusa.co.id", "x-real-ip": `10.0.0.${++nomorIp}`, ...headers },
  });
  return handleFormSubmission(request, { label: "konsultasi", scriptUrl, rules: RULES_KONSULTASI });
}

describe("handleFormSubmission konsultasi", () => {
  it("meneruskan isian yang dikenali ke Apps Script beserta secret", async () => {
    const res = await kirim({ ...ISIAN, liar: "dibuang" });
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { ok: true });
    const body = keScript[0];
    assert.equal(body.get("nama"), "Budi Santoso");
    assert.equal(body.get("telepon"), "+6281234567890");
    assert.equal(body.get("token"), "rahasia-uji");
    assert.equal(body.get("liar"), null);
  });

  it("URL Apps Script kosong dijawab belum-siap supaya form memakai mailto", async () => {
    const res = await kirim(ISIAN, { scriptUrl: "" });
    assert.equal(res.status, 503);
    assert.equal(((await res.json()) as { error: string }).error, "belum-siap");
    assert.equal(keScript.length, 0);
  });

  it("jenis kebutuhan di luar pilihan form ditolak", async () => {
    const res = await kirim({ ...ISIAN, kategori: "Pilihan karangan" });
    assert.equal(res.status, 400);
    assert.equal(keScript.length, 0);
  });

  it("isian satu huruf ditolak dengan nama kolomnya", async () => {
    const res = await kirim({ ...ISIAN, perusahaan: "1" });
    assert.equal(res.status, 400);
    assert.equal(((await res.json()) as { kolom: string }).kolom, "perusahaan");
  });

  it("honeypot terisi dibalas berhasil tanpa diteruskan", async () => {
    const res = await kirim({ ...ISIAN, website: "http://spam" });
    assert.equal(res.status, 200);
    assert.equal(keScript.length, 0);
  });

  it("kiriman dari situs lain ditolak", async () => {
    const res = await kirim(ISIAN, { headers: { origin: "https://jahat.example" } });
    assert.equal(res.status, 403);
  });

  it("Apps Script menolak: pengunjung melihat gagal", async () => {
    jawabanScript = () => Response.json({ status: "error", error: "unauthorized" });
    const res = await kirim(ISIAN);
    assert.equal(res.status, 502);
    assert.equal(((await res.json()) as { kode: string }).kode, "unauthorized");
  });

  it("halaman HTML dari Apps Script dilaporkan sebagai bukan-json tanpa isi mentahnya", async () => {
    jawabanScript = () => new Response("<!DOCTYPE html><title>Error</title>", { status: 200 });
    const res = await kirim(ISIAN);
    const body = (await res.json()) as { kode: string };
    assert.equal(body.kode, "bukan-json");
    assert.ok(!JSON.stringify(body).includes("DOCTYPE"));
  });

  it("notifikasi Telegram gagal tidak membatalkan kiriman yang sudah tersimpan", async () => {
    jawabanScript = () => Response.json({ status: "ok", telegram: "failed" });
    const res = await kirim(ISIAN);
    assert.equal(res.status, 200);
  });
});
