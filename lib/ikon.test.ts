import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { IKON, URL_FONT_IKON } from "./ikon";

const tsx = ["app", "components"].flatMap((d) =>
  readdirSync(d, { recursive: true })
    .map((f) => `${d}/${f}`)
    .filter((f) => f.endsWith(".tsx")),
);

/** Nama langsung di dalam span, atau dua nama di `{kondisi ? "close" : "menu"}`. */
const POLA = /material-symbols-outlined[^>]*>\s*(?:\{[^}]*\?\s*"(\w+)"\s*:\s*"(\w+)"\s*\}|(\w+))\s*</g;

describe("IKON", () => {
  it("persis sama dengan ikon yang dipakai kode", () => {
    const dipakai = new Set<string>();
    for (const f of tsx) {
      const isi = readFileSync(f, "utf8");
      const cocok = [...isi.matchAll(POLA)];
      // Bentuk penulisan lain tidak terbaca POLA dan bisa lolos diam-diam.
      assert.equal(cocok.length, isi.split("material-symbols-outlined").length - 1, `ada ikon yang tidak terbaca di ${f}`);
      for (const [, a, b, c] of cocok) for (const n of [a, b, c]) if (n) dipakai.add(n);
    }
    assert.deepEqual([...IKON].sort(), [...dipakai].sort());
  });

  it("mengirim icon_names urut abjad", () => {
    const nama = new URL(URL_FONT_IKON).searchParams.get("icon_names")?.split(",") ?? [];
    assert.deepEqual(nama, [...nama].sort());
  });
});
