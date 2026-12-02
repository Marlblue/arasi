import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { formatTanggal, serializeJsonLd } from "./artikel";

describe("serializeJsonLd", () => {
  it("meng-escape < supaya teks artikel tidak bisa menutup tag script", () => {
    const hasil = serializeJsonLd({ headline: "</script><script>alert(1)</script>" });
    assert.equal(hasil.includes("<"), false);
    assert.deepEqual(JSON.parse(hasil), { headline: "</script><script>alert(1)</script>" });
  });
});

describe("formatTanggal", () => {
  it("memakai zona Jakarta, bukan zona server", () => {
    // 17.30 UTC tanggal 1 sudah tanggal 2 di Jakarta.
    assert.equal(formatTanggal("2026-12-01T17:30:00Z"), "2 Desember 2026");
  });
});
