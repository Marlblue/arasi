import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Gambar di public/ disajikan langsung oleh LiteSpeed dari public_html (lihat deploy.yml),
      // bukan lewat optimizer Next, yang di cPanel memicu 508 karena batas proses akun.
      "@next/next/no-img-element": "off",
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "deploy/**", "_src/**"]),
]);

export default eslintConfig;
