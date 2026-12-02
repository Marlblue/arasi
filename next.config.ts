import type { NextConfig } from "next";

/**
 * Header keamanan, sama seperti nawwaf_friends. CSP yang ditegakkan cuma direktif yang
 * tidak bergantung pada daftar host: situs ini memuat Google Fonts dan peta Google Maps
 * (iframe di /hubungi), dan form kontaknya membuka mailto:, bukan POST ke luar.
 */
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: ["base-uri 'self'", "object-src 'none'", "frame-ancestors 'self'", "form-action 'self'"].join("; "),
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  // Sengaja tanpa includeSubDomains: subdomain lain (webmail, cpanel) belum tentu HTTPS semua.
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

const halamanLama = "solusi-industri|portofolio|produk|artikel|tentang-kami|hubungi";

const nextConfig: NextConfig = {
  // Hosting cPanel (Setup Node.js App): .next/standalone berisi server.js + node_modules
  // minimal, jadi bisa diupload tanpa npm install di server.
  output: "standalone",
  // Optimizer gambar Next tidak dipakai (semua gambar <img> biasa dari public/, disajikan
  // LiteSpeed), jadi sharp tidak perlu ikut ke server. Binary-nya juga khusus OS tempat build.
  outputFileTracingExcludes: {
    "*": ["node_modules/.pnpm/sharp@*/**", "node_modules/.pnpm/@img+*/**", "node_modules/.pnpm/detect-libc@*/**"],
  },
  images: { unoptimized: true },
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.arasinusa.co.id" }],
        destination: "https://arasinusa.co.id/:path*",
        permanent: true,
      },
      // URL situs HTML statis lama (sampai Desember 2026) sudah terindeks Google dan
      // tersebar di bio media sosial; arahkan ke alamat barunya, jangan biarkan 404.
      { source: "/index.html", destination: "/", permanent: true },
      { source: `/:halaman(${halamanLama}).html`, destination: "/:halaman", permanent: true },
      { source: "/tentang.html", destination: "/tentang-kami", permanent: true },
      // Artikel situs lama adalah contoh dari draf desain dan sudah dihapus (artikel kini
      // ditulis di Sanity), jadi alamatnya diarahkan ke daftar artikel.
      { source: "/artikel-:slug([a-z0-9-]+).html", destination: "/artikel", permanent: true },
      { source: "/artikel-:slug([a-z0-9-]+)", destination: "/artikel", permanent: true },
    ];
  },
};

export default nextConfig;
