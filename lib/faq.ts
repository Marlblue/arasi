// FAQ beranda: 10 pertanyaan yang paling sering diajukan klien, dari tim Arasi (notulen rapat
// 18 November 2026, poin 6; dokumen "Pertanyaan Jawaban Customer Solution System", bagian A).
// Ikut dikirim sebagai data terstruktur FAQPage untuk mesin pencari dan pencarian berbasis AI,
// jadi jawaban di sini harus sama persis dengan yang tampil di halaman.
export type Tanya = { q: string; a: string };

export const faq: Tanya[] = [
  {
    q: "ARASI bergerak di bidang apa saja? Hanya suku cadang, atau bisa menangani kebutuhan engineering?",
    a: "Kami bergerak di bidang General Trading dan Engineering Supply. Kami menyediakan kebutuhan industri seperti mechanical parts, electrical components, peralatan pneumatik dan hidrolik, komponen otomasi, industrial tools, precision tools, serta pekerjaan fabrikasi dan machining. Selain pengadaan barang, kami membantu mengidentifikasi kebutuhan teknis, mencari produk, memeriksa spesifikasi, dan mengoordinasikan pengadaan sesuai kebutuhan operasional Anda.",
  },
  {
    q: "Bagaimana jika barang kami tidak punya merek atau part number?",
    a: "Kami bisa mengidentifikasinya dari foto, sampel produk, drawing, ukuran, material, maupun data teknis yang tersedia. Tim engineering menganalisis karakteristik dan fungsi komponen, sedangkan tim purchasing mencari supplier atau manufacturer yang sesuai. Tujuannya bukan sekadar barang yang bentuknya mirip, tetapi fungsi dan spesifikasinya cocok dengan aplikasi Anda.",
  },
  {
    q: "Bagaimana memastikan barang yang ditawarkan kompatibel dengan mesin kami?",
    a: "Sebelum memberi rekomendasi, kami memeriksa parameter yang relevan seperti dimensi, material, konstruksi, working pressure, voltage, kapasitas, performa, jenis koneksi, dan kondisi operasi. Bila perlu, kami meminta datasheet, manual, drawing, nameplate, atau part number untuk memvalidasi kompatibilitas dengan mesin yang sudah ada.",
  },
  {
    q: "Jika produk original mahal atau lead time-nya lama, apakah ada alternatif merek lain?",
    a: "Ada. Kami membantu mencari produk original maupun alternatif dari manufacturer lain. Alternatif dievaluasi dari fungsi, spesifikasi, dimensi, material, kapasitas, kualitas, dan kompatibilitasnya. Perbedaan keduanya kami jelaskan agar Anda bisa memutuskan berdasarkan kebutuhan teknis, risiko, dan biaya.",
  },
  {
    q: "Apakah ARASI bisa melakukan pengadaan langsung dari luar negeri, misalnya China?",
    a: "Bisa. Kami mengoordinasikan pengadaan dari supplier atau manufacturer luar negeri, mulai dari identifikasi produk, pencarian supplier, permintaan quotation, verifikasi spesifikasi dan stok, sampai pengaturan pengiriman. Barang dari China dapat dikirim lewat warehouse forwarder, misalnya di Guangzhou, lalu diteruskan ke Indonesia melalui jalur udara atau laut. Ketentuan dokumen impor dan LARTAS kami periksa sebelum transaksi.",
  },
  {
    q: "Mengapa harga penawaran ARASI bisa berbeda dengan marketplace atau supplier lain?",
    a: "Harga penawaran memperhitungkan harga barang, pengiriman dari supplier, transportasi internasional bila impor, biaya kepabeanan dan pajak yang relevan, pengiriman domestik, serta biaya penanganan pengadaan. Untuk barang impor, berat aktual atau volumetrik dan metode pengiriman ikut dihitung. Perbandingan harga sebaiknya melihat kesetaraan spesifikasi, keaslian, garansi, dan total biaya sampai ke lokasi Anda.",
  },
  {
    q: "Bagaimana jika barang yang diterima tidak sesuai PO atau rusak?",
    a: "Kami memeriksa barang terhadap Purchase Order, spesifikasi yang disepakati, dan dokumen pendukungnya. Jika ada ketidaksesuaian, kondisi barang kami dokumentasikan dan kami telusuri bersama supplier atau manufacturer. Penyelesaiannya bisa berupa penggantian, perbaikan, atau mekanisme klaim lain sesuai kontrak, garansi, dan kebijakan pihak terkait.",
  },
  {
    q: "Berapa lama waktu pengadaan, dan apakah barang bisa datang sesuai jadwal?",
    a: "Lead time dipengaruhi ketersediaan stok, lokasi supplier, proses produksi, metode pengiriman, dan prosedur impor. Sebelum memberi estimasi, kami mengonfirmasi ketersediaan stok dan jadwal pengiriman ke supplier. Estimasi disampaikan berdasarkan informasi itu dan kami perbarui bila jadwalnya berubah.",
  },
  {
    q: "Apakah ARASI bisa membuat komponen berdasarkan drawing atau sampel dari kami?",
    a: "Bisa. Kami mengerjakan custom fabrication dan machining berdasarkan drawing atau sampel. Tahapannya meliputi analisis drawing, identifikasi material, pemeriksaan dimensi dan toleransi, pemilihan proses, serta pemeriksaan hasil. Jika datanya belum lengkap, kami mengklarifikasi dimensi, material, finishing, dan toleransi sebelum pekerjaan disetujui.",
  },
  {
    q: "Apa keunggulan ARASI dibandingkan supplier lain?",
    a: "Kami menggabungkan pendekatan General Trading dengan pemahaman engineering. Kami membantu Anda memahami kebutuhan teknis, mencari sumber pengadaan lokal maupun internasional, mengevaluasi alternatif produk, serta mengoordinasikan kebutuhan spare part, industrial equipment, fabrikasi, dan machining. Fokus kami adalah kelancaran operasional, maintenance, dan produksi Anda.",
  },
];
