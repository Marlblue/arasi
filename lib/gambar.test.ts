import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { posterGambar, sumberGambar } from "./gambar";
import { varianGambar } from "./varianGambar";

const berkas = readdirSync("public/assets/img", { recursive: true })
  .map((f) => String(f).replaceAll("\\", "/"))
  .filter((f) => /\.(jpe?g|png)$/i.test(f));

describe("varian gambar", () => {
  it("cocok dengan isi public/assets/img (kalau gagal: pnpm images:variants)", () => {
    assert.deepEqual(Object.keys(varianGambar).sort(), [...berkas].sort());
    for (const f of berkas) {
      const hash = createHash("sha1").update(readFileSync(`public/assets/img/${f}`)).digest("hex").slice(0, 8);
      assert.equal(varianGambar[f][2], hash, f);
    }
  });

  it("semua URL di srcset dan poster punya berkasnya", () => {
    for (const f of berkas) {
      const { src, srcSet = "" } = sumberGambar(`/assets/img/${f}`);
      const urls = [src, posterGambar(`/assets/img/${f}`), ...srcSet.split(", ").map((s) => s.split(" ")[0])];
      for (const u of urls) assert.ok(existsSync(`public${u.split("?")[0]}`), u);
    }
  });

  it("membiarkan gambar dari luar folder apa adanya", () => {
    assert.deepEqual(sumberGambar("https://cdn.sanity.io/x.jpg"), { src: "https://cdn.sanity.io/x.jpg" });
  });
});
