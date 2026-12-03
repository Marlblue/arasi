import assert from "node:assert/strict";
import { test } from "node:test";
import { kebutuhanDariUrl, kirimKonsultasi, mailtoKontak } from "./kontak";

test("mailto memuat subjek dan isi form", () => {
  const url = mailtoKontak({
    nama: "Budi",
    perusahaan: "PT Contoh & Rekan",
    email: "budi@contoh.co.id",
    telepon: "0812 0000 0000",
    kategori: "Jig & Fixture Custom",
    pesan: "Jig untuk 3 varian part",
  });
  assert.ok(url.startsWith("mailto:admin@arasinusa.co.id?subject="));
  const q = new URLSearchParams(url.split("?")[1]);
  assert.equal(q.get("subject"), "Permintaan konsultasi: Jig & Fixture Custom (PT Contoh & Rekan)");
  assert.match(q.get("body") ?? "", /Kebutuhan:\nJig untuk 3 varian part$/);
});

test("kategori kosong ditulis Umum", () => {
  const url = mailtoKontak({ nama: "", perusahaan: "X", email: "", telepon: "", kategori: "", pesan: "" });
  assert.match(decodeURIComponent(url), /Permintaan konsultasi: Umum \(X\)/);
});

test("?kebutuhan= hanya menerima pilihan yang ada di form", () => {
  assert.equal(kebutuhanDariUrl("?kebutuhan=Jig%20%26%20Fixture%20Custom"), "Jig & Fixture Custom");
  assert.equal(kebutuhanDariUrl("?kebutuhan=Apa%20saja"), null);
  assert.equal(kebutuhanDariUrl(""), null);
});

test("kirimKonsultasi menerjemahkan jawaban server", async () => {
  const jawab = (status: number, body: unknown) => async () => Response.json(body, { status });
  const isi = new FormData();
  assert.deepEqual(await kirimKonsultasi(isi, jawab(200, { ok: true })), { ok: true });
  assert.deepEqual(await kirimKonsultasi(isi, jawab(503, { ok: false, error: "belum-siap" })), { ok: false, belumSiap: true });
  assert.deepEqual(await kirimKonsultasi(isi, jawab(429, { ok: false, error: "Terlalu banyak." })), { ok: false, pesan: "Terlalu banyak." });
  assert.deepEqual(await kirimKonsultasi(isi, jawab(400, { ok: false, error: "Ada isian yang belum benar.", kolom: "perusahaan" })), {
    ok: false,
    pesan: 'Isian "Perusahaan" belum benar. Periksa kembali kolom tersebut.',
  });
  const putus = async () => {
    throw new TypeError("network");
  };
  const gagal = await kirimKonsultasi(isi, putus);
  assert.equal(gagal.ok, false);
});
