// Foto/video per slider proyek. `fit`: "" = cover, "contain" = utuh berlatar putih (gambar CAD),
// "pos:X% Y%" = cover dengan titik fokus. Berkas .mp4 = video; posternya .jpg bernama sama di img/real.
export type Slide = { src: string; alt: string; fit: string; label: string };

export const slides = {
  "robot-painting": [
    { src: "real/robot-painting-2.jpg", alt: "Robot painting kolaboratif di atas base stasiun kerja", fit: "", label: "" },
    { src: "real/robot-painting-3.jpg", alt: "Robot painting terpasang di booth pengecatan", fit: "pos:78% 50%", label: "" },
    { src: "real/robot-painting-4.jpg", alt: "Robot painting di atas base beroda sebelum instalasi", fit: "contain", label: "" },
  ],
  "agv": [
    { src: "real/agv-unit.jpg", alt: "Unit AGV dengan panel layar dan tombol kontrol", fit: "", label: "" },
    { src: "video/agv-run-2.mp4", alt: "Video AGV menarik troli bumper di jalur produksi", fit: "", label: "" },
    { src: "video/agv-run-1.mp4", alt: "Video troli bumper yang ditarik AGV", fit: "", label: "" },
  ],
  // Nama berkasnya terbalik dari isinya: ptl-after.jpg adalah ilustrasi operator mencari part
  // berkeliling (kondisi sebelum), ptl-before.jpg ilustrasi rak berlampu (kondisi sesudah).
  "pick-to-light": [
    { src: "real/ptl-after.jpg", alt: "Rak sebelum pick to light: operator mencari part di banyak lokasi", fit: "pos:82% 60%", label: "Before" },
    { src: "real/ptl-before.jpg", alt: "Rak pick to light: operator dipandu lampu langsung ke lokasi part", fit: "pos:100% 75%", label: "After" },
    { src: "real/ptl-pasang-1.jpg", alt: "Tim ARASI memasang modul pick to light di rak komponen", fit: "", label: "Before" },
    { src: "real/ptl-pasang-2.jpg", alt: "Pemeriksaan rak komponen sebelum pick to light dipasang", fit: "", label: "Before" },
    { src: "video/ptl-rak.mp4", alt: "Video operator mengambil komponen yang ditunjuk lampu pick to light", fit: "contain", label: "After" },
    { src: "video/ptl-hmi.mp4", alt: "Video panel HMI pick to light menampilkan status tiap lokasi rak", fit: "contain", label: "After" },
  ],
  "tangga-operator": [
    { src: "real/ladder-kao-1.jpg", alt: "Tangga operator dengan platform dan handrail hasil modifikasi", fit: "contain", label: "" },
    { src: "real/ladder-kao-2.jpg", alt: "Tangga operator beroda dengan pijakan anti-slip", fit: "contain", label: "" },
    { src: "projects/ladder-kao-cad.jpg", alt: "Gambar kerja tangga operator: kondisi awal, perpanjangan, dan hasil", fit: "contain", label: "" },
  ],
  "trolley-car-stat": [
    { src: "real/rack-shc-1.jpg", alt: "Dua unit trolley rak part beroda dengan dudukan berjajar", fit: "", label: "" },
    { src: "real/rack-shc-2.jpg", alt: "Trolley rak part sebelum dikirim ke pabrik klien", fit: "", label: "" },
    { src: "projects/trolley-car-stat.jpg", alt: "Gambar kerja trolley car stat: rangka hollow, wood block, dan caster", fit: "contain", label: "" },
  ],
  "rack-shoes": [
    { src: "projects/rack-shoes-4.jpg", alt: "Gambar kerja rak sepatu model 4, panjang 4,6 meter", fit: "contain", label: "" },
    { src: "projects/rack-shoes-1.jpg", alt: "Gambar kerja rak sepatu model 1", fit: "contain", label: "" },
    { src: "projects/rack-shoes-5.jpg", alt: "Gambar kerja rak sepatu model 5, susun tiga tingkat", fit: "contain", label: "" },
  ],
  "idemitsu": [
    { src: "projects/idemitsu-gayung.jpg", alt: "Gambar kerja gayung sampling 4 meter, empat segmen", fit: "contain", label: "" },
    { src: "projects/idemitsu-grating.jpg", alt: "Gambar kerja grating penutup gutter", fit: "contain", label: "" },
    { src: "projects/idemitsu-tiang.jpg", alt: "Gambar kerja tiang safety berpengait", fit: "contain", label: "" },
  ],
} satisfies Record<string, Slide[]>;

export type SliderId = keyof typeof slides;
