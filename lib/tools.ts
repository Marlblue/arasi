// Slide carousel "Tools & Fabrication" di beranda: dokumentasi dari tim Arasi (notulen rapat
// 18 November 2026, poin 4). `utuh` untuk foto tegak dan gambar CAD, yang kalau dipotong
// memenuhi bingkai lebar justru kehilangan bentuk barangnya. `video` di public/assets/video,
// posternya .jpg bernama sama di img/real.
export type SlideTools = {
  judul: string;
  klien: string;
  gambar: string;
  alt: string;
  teks: string;
  utuh?: true;
  video?: string;
};

export const slideTools: SlideTools[] = [
  {
    judul: "Ladder Operator",
    klien: "PT KAO Indonesia",
    gambar: "real/ladder-kao-1.jpg",
    alt: "Tangga operator beroda dengan platform, handrail, dan pijakan anti-slip",
    teks: "Tangga operator beroda dengan platform kerja, handrail, dan pijakan anti-slip. Tinggi platform diperpanjang mengikuti area kerja baru di lini produksi.",
    utuh: true,
  },
  {
    judul: "Rack Part",
    klien: "PT Shin Heung Indonesia",
    gambar: "real/rack-shc-1.jpg",
    alt: "Dua unit trolley rak part beroda dengan dudukan berjajar di tiap tingkat",
    teks: "Trolley rak part beroda dengan dudukan berjajar di setiap tingkat, supaya part tetap terpisah dan tidak saling bergesekan selama dipindahkan antarproses.",
  },
  {
    judul: "System Jig Part",
    klien: "PT Sugity Creatives",
    gambar: "real/jig-sugity-kiri.jpg",
    alt: "Desain 3D jig part sisi kiri dengan toggle clamp dan handle angkat",
    teks: "Pasangan jig kiri dan kanan untuk part otomotif, lengkap dengan toggle clamp dan handle angkat. Desain 3D dibuat lebih dulu untuk memastikan posisi part dan titik jepit sebelum fabrikasi.",
    utuh: true,
  },
  {
    judul: "CNC Machining",
    klien: "",
    gambar: "real/cnc-machining.jpg",
    alt: "Video mesin CNC milling memotong benda kerja yang dicekam ragum",
    teks: "Pemesinan komponen di mesin CNC milling: benda kerja dicekam di ragum, lalu dipotong dengan aliran coolant untuk menjaga dimensi dan permukaan.",
    video: "cnc-machining.mp4",
  },
];
