"use client";

import { useState } from "react";

const slides = [
  {
    judul: "Jig Assy Cover DRL",
    gambar: "/assets/img/jig-assy-cover-drl-in-precision-247741.jpg",
    alt: "Jig Assy Cover DRL in precision engineering workshop",
    teks: "Tooling & Fixture presisi tinggi untuk memastikan akurasi posisi cover DRL tanpa risiko goresan pada komponen otomotif. Dirancang dengan toleransi ketat ±0.015 mm yang telah terverifikasi melalui pengukuran CMM.",
  },
  {
    judul: "Folding Pallet",
    gambar: "/assets/img/workshop-fabrikasi.jpg",
    alt: "Folding Pallet Logistics & Handling Industrial Fabrication",
    teks: "Logistics & Handling. Pallet lipat baja struktural tugas berat untuk efisiensi ruang gudang dan proteksi pemindahan material produksi, didukung mekanisme engsel presisi yang kuat dan tahan lama.",
  },
  {
    judul: "Door Plate Trolley",
    gambar: "/assets/img/workshop-fabrikasi.jpg",
    alt: "Door Plate Trolley Shop Floor Assembly Material Handling",
    teks: "Shop Floor Trolley. Troli transfer komponen pelat pintu dengan bantalan pelindung khusus untuk alur kerja antarstasiun yang aman dan ergonomis tanpa risiko goresan pada permukaan benda kerja.",
  },
  {
    judul: "Tools Cabinet",
    gambar: "/assets/img/tools-cabinet-modular-industrial-storage-workshop-9a33ba.jpg",
    alt: "Tools Cabinet Modular Industrial Storage Workshop",
    teks: "Workshop Storage. Lemari partikel perkakas modular dengan sistem penguncian andal serta laci bersekat terorganisir untuk standarisasi lingkungan 5S di area workshop dan fasilitas permesinan pabrik.",
  },
];

const tombolNav =
  "absolute top-[190px] md:top-[250px] lg:top-[280px] -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-slate-900/80 hover:bg-industrial-red text-white border border-slate-600 hover:border-industrial-red flex items-center justify-center transition-all duration-150 backdrop-blur-xs shadow-xl";

// Carousel "Tools & Fabrication" di beranda: satu foto besar per slide.
export default function ToolsCarousel() {
  const [i, setI] = useState(0);
  const n = slides.length;
  const go = (k: number) => setI((k + n) % n);

  return (
    <section className="relative w-full bg-slate-900 border-b border-border-technical py-16 lg:py-20">
      <div className="wrap">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-700/80 mb-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight leading-tight">
              Tools &amp; Fabrication
            </h2>
            <p className="text-slate-400 text-body-sm mt-2">
              Solusi rekayasa presisi terintegrasi mulai dari perancangan model 3D CAD hingga proses pemesinan dan
              perakitan aktual.
            </p>
          </div>
        </div>
        <div
          className="relative w-full bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-2xl"
          aria-roledescription="carousel"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") go(i - 1);
            else if (e.key === "ArrowRight") go(i + 1);
          }}
        >
          <div className="relative w-full overflow-hidden">
            {slides.map((s, k) => (
              <div
                key={s.judul}
                className="w-full"
                hidden={k !== i}
                role="group"
                aria-roledescription="slide"
                aria-label={`${k + 1} dari ${n}`}
              >
                <div className="relative w-full h-[380px] md:h-[500px] lg:h-[560px] bg-slate-900 overflow-hidden">
                  <img
                    alt={s.alt}
                    className="w-full h-full object-cover object-center"
                    src={s.gambar}
                    loading={k === 0 ? undefined : "lazy"}
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-transparent to-black/30" />
                </div>
                <div className="p-6 md:p-8 bg-slate-950 border-t border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="max-w-3xl">
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{s.judul}</h3>
                    <p className="text-slate-300 text-body-sm leading-relaxed">{s.teks}</p>
                  </div>
                  <div className="shrink-0">
                    <a
                      className="inline-flex items-center gap-2 bg-industrial-red hover:bg-industrial-red-hover text-white text-label-md px-6 py-3 rounded-lg font-bold uppercase tracking-wider transition-colors shadow-xs"
                      href="#kontak"
                    >
                      <span>Konsultasi Tooling</span>
                      <span className="material-symbols-outlined text-sm" aria-hidden="true">
                        arrow_forward
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button aria-label="Slide sebelumnya" className={`${tombolNav} left-3 md:left-6`} type="button" onClick={() => go(i - 1)}>
            <span className="material-symbols-outlined text-2xl" aria-hidden="true">
              chevron_left
            </span>
          </button>
          <button aria-label="Slide berikutnya" className={`${tombolNav} right-3 md:right-6`} type="button" onClick={() => go(i + 1)}>
            <span className="material-symbols-outlined text-2xl" aria-hidden="true">
              chevron_right
            </span>
          </button>
          <div className="absolute top-[340px] md:top-[460px] lg:top-[515px] left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-slate-950/70 backdrop-blur-xs px-3.5 py-1.5 rounded-full border border-slate-700/60">
            {slides.map((s, k) => (
              <button
                key={s.judul}
                aria-label={`Slide ${k + 1}`}
                aria-current={k === i ? "true" : undefined}
                className={`carousel-dot h-2.5 rounded-full transition-all duration-200 ${
                  k === i ? "w-5 bg-industrial-red" : "w-2.5 bg-slate-600 hover:bg-slate-400"
                }`}
                type="button"
                onClick={() => go(k)}
              />
            ))}
            <span className="text-slate-400 text-[11px] pl-2 border-l border-slate-700 ml-1" aria-live="polite">
              {i + 1} / {n}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
