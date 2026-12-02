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
  "pick-to-light": [
    { src: "real/ptl-before.jpg", alt: "Rak sebelum pick to light: operator mencari part di banyak lokasi", fit: "pos:100% 75%", label: "Before" },
    { src: "real/ptl-after.jpg", alt: "Rak pick to light: operator dipandu lampu langsung ke lokasi part", fit: "pos:82% 60%", label: "After" },
  ],
} satisfies Record<string, Slide[]>;

export type SliderId = keyof typeof slides;
