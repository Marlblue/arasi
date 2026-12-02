import type { SliderId } from "./slider";

export const kategoriProyek = [
  { id: "jig", nama: "Jig & Fixture" },
  { id: "fabrikasi", nama: "Fabrikasi" },
  { id: "otomasi", nama: "Otomasi" },
  { id: "modifikasi", nama: "Modifikasi Fasilitas" },
] as const;

export type KategoriProyek = (typeof kategoriProyek)[number]["id"];

// `gambar` berupa path di public/assets/img, atau `slider` untuk proyek yang punya beberapa foto/video.
// `cad` = gambar render/CAD berlatar putih, jadi ditampilkan utuh, tidak dipotong.
export type Proyek = {
  id: string;
  kategori: KategoriProyek;
  judul: string;
  klien: string;
  konteks: string;
  deskripsi: string;
  tahapan: string[];
  gambar?: string;
  slider?: SliderId;
  cad?: boolean;
};

export const proyek: Proyek[] = [
  {
    id: "jig-punch-press",
    kategori: "jig",
    judul: "Jig part ke mesin punch press",
    klien: "PT Sugity Creatives",
    konteks: "Otomotif · stamping",
    deskripsi: "Base plate jig dengan fixture connector, insert bushing berflens, dan handle angkat untuk memosisikan part secara konsisten saat proses punching.",
    tahapan: ["Gambar & sampel part", "Desain 3D", "Machining", "Inspeksi dimensi", "Trial di mesin"],
    gambar: "projects/jig-punch-press.jpg",
    cad: true,
  },
  {
    id: "jig-cover-drl",
    kategori: "jig",
    judul: "Jig Assy Cover DRL",
    klien: "PT Sugity Creatives",
    konteks: "Otomotif · perakitan lampu",
    deskripsi: "Tiga varian dudukan perakitan cover DRL, dirancang agar permukaan part tidak tergores dan posisinya konsisten di setiap siklus.",
    tahapan: ["Gambar & sampel", "Desain 3D", "Machining", "Inspeksi dimensi", "Trial di lini"],
    gambar: "real/jig-drl-1-mfg.jpg",
  },
  {
    id: "base-robot-fanuc",
    kategori: "fabrikasi",
    judul: "Base & jig robot Fanuc",
    klien: "PT Sugity Creatives",
    konteks: "Otomotif · stasiun robot",
    deskripsi: "Meja dudukan robot Fanuc dan meja controller berangka baja, dengan roda dan leveling foot agar stasiun robot mudah dipindah dan diposisikan ulang.",
    tahapan: ["Data robot & area", "Desain 3D rangka", "Fabrikasi las", "Finishing", "Instalasi"],
    gambar: "projects/base-robot-fanuc.jpg",
    cad: true,
  },
  {
    id: "cover-grille-bumper",
    kategori: "fabrikasi",
    judul: "Cover grille bumper Fortuner",
    klien: "PT Sugity Creatives",
    konteks: "Otomotif · custom part",
    deskripsi: "Komponen cover grille bumper untuk lini Toyota Fortuner, dibuat mengikuti gambar kerja dan dimensi part dari customer.",
    tahapan: ["Gambar kerja", "Desain 3D", "Fabrikasi", "Inspeksi dimensi", "Serah terima"],
    gambar: "projects/cover-grille-bumper.jpg",
    cad: true,
  },
  {
    id: "folding-pallet",
    kategori: "fabrikasi",
    judul: "Folding pallet",
    klien: "PT Sugity Creatives",
    konteks: "Logistik · material handling",
    deskripsi: "Palet baja lipat untuk penumpukan komponen dan penghematan ruang saat kosong, dengan engsel yang dirancang untuk pemakaian berulang.",
    tahapan: ["Kebutuhan beban", "Desain struktur", "Fabrikasi las", "Finishing", "Serah terima"],
    gambar: "real/folding-pallet.jpg",
  },
  {
    id: "trolley-door-plate",
    kategori: "fabrikasi",
    judul: "Trolley door plate",
    klien: "PT Shin Heung Indonesia",
    konteks: "Material handling",
    deskripsi: "Troli pemindah pelat pintu antarstasiun, dengan rangka dan dudukan yang menjaga permukaan benda kerja tetap aman.",
    tahapan: ["Survei part", "Desain 3D", "Fabrikasi", "Finishing", "Serah terima"],
    gambar: "real/trolley-door-plate.jpg",
  },
  {
    id: "trolley-pipe-ac",
    kategori: "fabrikasi",
    judul: "Trolley pipe AC",
    klien: "LG Electronics Indonesia",
    konteks: "Material handling",
    deskripsi: "Troli stainless untuk penyimpanan dan pemindahan pipa AC di area produksi.",
    tahapan: ["Survei part", "Desain", "Fabrikasi stainless", "Finishing", "Serah terima"],
    gambar: "real/trolley-pipe-ac.jpg",
  },
  {
    id: "tools-cabinet",
    kategori: "fabrikasi",
    judul: "Tools cabinet",
    klien: "PT KAO Indonesia",
    konteks: "Shop floor",
    deskripsi: "Kabinet dan meja stainless untuk penyimpanan perkakas di area produksi.",
    tahapan: ["Survei area", "Desain", "Fabrikasi stainless", "Finishing", "Instalasi"],
    gambar: "real/tools-cabinet.jpg",
  },
  {
    id: "dryer-tools-cabinet",
    kategori: "fabrikasi",
    judul: "Dryer tools cabinet",
    klien: "PT KAO Indonesia",
    konteks: "Shop floor · higienis",
    deskripsi: "Kabinet pengering perkakas berbahan stainless, dari desain rak bagian dalam sampai unit terpasang.",
    tahapan: ["Kebutuhan proses", "Desain 3D", "Fabrikasi stainless", "Finishing", "Instalasi"],
    gambar: "real/dryer-cabinet.jpg",
  },
  {
    id: "halal-certify-tools",
    kategori: "fabrikasi",
    judul: "Halal certify tools",
    klien: "PT KAO Indonesia",
    konteks: "Fasilitas produksi",
    deskripsi: "Pembuatan dan pemasangan perlengkapan stainless pendukung proses sertifikasi halal di area produksi.",
    tahapan: ["Survei lapangan", "Desain", "Fabrikasi stainless", "Instalasi", "Serah terima"],
    gambar: "real/kao-halal-6.jpg",
  },
  {
    id: "air-assist",
    kategori: "otomasi",
    judul: "Air assist injection machine",
    klien: "PT Sugity Creatives",
    konteks: "Special purpose machine",
    deskripsi: "Unit air assist untuk mesin injeksi, dirakit lengkap dengan regulator, tabung udara, dan panel kontrol.",
    tahapan: ["Studi proses", "Desain", "Perakitan", "Wiring", "Commissioning"],
    gambar: "real/spm-air-assist.jpg",
  },
  {
    id: "temperature-control",
    kategori: "otomasi",
    judul: "Temperature control panel",
    klien: "PT Sugity Creatives",
    konteks: "Special purpose machine",
    deskripsi: "Panel kontrol temperatur untuk proses produksi, dari perakitan komponen sampai uji fungsi.",
    tahapan: ["Studi proses", "Desain panel", "Perakitan", "Wiring", "Uji fungsi"],
    gambar: "real/spm-temp-control.jpg",
  },
  {
    id: "pick-to-light",
    kategori: "otomasi",
    judul: "Pick To Light System",
    klien: "PT Sugity Creatives",
    konteks: "Perakitan · poka-yoke",
    deskripsi: "Lampu indikator di setiap rak memandu operator mengambil komponen yang benar, terhubung ke panel HMI dan kontrol lini.",
    tahapan: ["Audit rak", "Desain modul", "Wiring & PLC", "Uji urutan", "Pelatihan operator"],
    slider: "pick-to-light",
  },
  {
    id: "agv",
    kategori: "otomasi",
    judul: "AGV System",
    klien: "",
    konteks: "Intralogistik",
    deskripsi: "Kendaraan berpemandu otomatis yang menarik troli komponen antar-stasiun, mendukung keselamatan kerja dan kelancaran alur produksi.",
    tahapan: ["Pemetaan rute", "Desain troli", "Instalasi", "Integrasi stasiun", "Uji jalan"],
    slider: "agv",
  },
  {
    id: "robot-painting",
    kategori: "otomasi",
    judul: "Robot Painting Integrated System",
    klien: "",
    konteks: "Coating",
    deskripsi: "Integrasi robot pengecatan di stasiun kerja untuk hasil lapisan yang konsisten, proses lebih efisien, dan produksi yang stabil.",
    tahapan: ["Studi proses", "Desain base & layout", "Integrasi robot & PLC", "Teaching", "Commissioning"],
    slider: "robot-painting",
  },
  {
    id: "bypass-conveyor",
    kategori: "modifikasi",
    judul: "Bypass conveyor",
    klien: "PT Nippon Indosari Corpindo (Sari Roti)",
    konteks: "Food processing",
    deskripsi: "Jalur conveyor bypass untuk lini roti lapis dan dorayaki, menghubungkan slicer ke mesin packing dengan belt food grade dan rangka stainless.",
    tahapan: ["Survei layout", "Desain jalur", "Fabrikasi rangka", "Instalasi & motor", "Uji aliran"],
    gambar: "projects/bypass-conveyor.jpg",
  },
  {
    id: "tangga-operator",
    kategori: "modifikasi",
    judul: "Modifikasi tangga operator",
    klien: "PT KAO Indonesia",
    konteks: "K3 · ergonomi",
    deskripsi: "Perpanjangan platform tangga operator lengkap dengan handrail dan pijakan anti-slip, disesuaikan dengan ketinggian area kerja yang baru.",
    tahapan: ["Ukur area", "Desain K3", "Fabrikasi", "Instalasi", "Serah terima"],
    gambar: "projects/tangga-operator-kao.jpg",
    cad: true,
  },
  {
    id: "asphalt-repair",
    kategori: "modifikasi",
    judul: "Perbaikan jalan aspal pabrik",
    klien: "TACI",
    konteks: "Fasilitas pabrik",
    deskripsi: "Perbaikan permukaan jalan aspal di area pabrik, dikerjakan bertahap dengan pengamanan area kerja.",
    tahapan: ["Survei kerusakan", "Rencana kerja", "Pembongkaran", "Pengaspalan", "Serah terima"],
    gambar: "real/taci-2.jpg",
  },
];
