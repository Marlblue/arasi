"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import Gambar from "./Gambar";
import { posterGambar } from "@/lib/gambar";
import { slides, type SliderId } from "@/lib/slider";

/**
 * Slider foto/video kecil di kartu proyek. Geseran memakai scroll-snap bawaan browser
 * (jadi swipe di HP terasa alami); state hanya mengikuti posisi scroll-nya.
 * Video hanya diputar saat slide-nya aktif dan slider terlihat di layar, supaya
 * halaman dengan beberapa slider tidak memutar semua video sekaligus.
 */
export default function Slider({
  id,
  className = "ratio-4-3",
  imgClassName,
}: {
  id: SliderId;
  className?: string;
  imgClassName?: string;
}) {
  const items = slides[id];
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [terlihat, setTerlihat] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((es) => setTerlihat(es[0].isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    track.current?.querySelectorAll("video").forEach((v) => {
      // play() ditolak browser kalau pengunjung belum berinteraksi; video tetap menampilkan poster.
      if (Number(v.dataset.slide) === i && terlihat) v.play().catch(() => {});
      else if (!v.paused) v.pause();
    });
  }, [i, terlihat]);

  useEffect(() => {
    const t = track.current;
    if (!t) return;
    let timer: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      clearTimeout(timer);
      timer = setTimeout(() => setI(Math.round(t.scrollLeft / Math.max(1, t.clientWidth))), 60);
    };
    // Lebar slide ikut berubah saat jendela diubah ukurannya; tanpa ini posisi scroll
    // tertinggal di tengah dua slide.
    const onResize = () => {
      t.scrollLeft = Math.round(t.scrollLeft / Math.max(1, t.clientWidth)) * t.clientWidth;
    };
    t.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(timer);
      t.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const go = useCallback(
    (n: number) => {
      const t = track.current;
      if (!t) return;
      const k = Math.max(0, Math.min(items.length - 1, n));
      t.scrollTo({ left: k * t.clientWidth });
    },
    [items.length],
  );

  // Slider sering ada di dalam kartu yang berupa link; klik tombolnya tidak boleh ikut membuka link.
  const tahan = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div className={`media ${className} slider`} ref={root} aria-roledescription="carousel">
      <div
        className="slides"
        ref={track}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            go(i - 1);
          } else if (e.key === "ArrowRight") {
            e.preventDefault();
            go(i + 1);
          }
        }}
      >
        {items.map((s, k) => {
          const fitClass = s.fit === "contain" ? " contain" : "";
          const posisi = s.fit.startsWith("pos:") ? { objectPosition: s.fit.slice(4) } : undefined;
          const video = s.src.endsWith(".mp4");
          return (
            <div
              key={s.src}
              className={`slide${fitClass}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${k + 1} dari ${items.length}`}
            >
              {video ? (
                <video
                  src={`/assets/${s.src}`}
                  poster={posterGambar(`/assets/img/real/${s.src.split("/").pop()?.replace(".mp4", ".jpg")}`)}
                  muted
                  loop
                  playsInline
                  preload="none"
                  disablePictureInPicture
                  aria-label={s.alt}
                  data-slide={k}
                />
              ) : (
                <Gambar
                  src={`/assets/img/${s.src}`}
                  alt={s.alt}
                  sizes="(min-width: 1024px) 600px, 100vw"
                  // Slide yang bersebelahan dengan slide aktif dimuat lebih dulu supaya tidak kosong saat digeser.
                  loading={Math.abs(k - i) <= 1 ? "eager" : "lazy"}
                  className={k === 0 ? imgClassName : undefined}
                  style={posisi}
                />
              )}
              {s.label && <span className="sl-tag">{s.label}</span>}
            </div>
          );
        })}
      </div>
      <button
        type="button"
        className="sl-btn sl-prev"
        aria-label="Foto sebelumnya"
        disabled={i === 0}
        onClick={(e) => {
          tahan(e);
          go(i - 1);
        }}
      >
        <span className="material-symbols-outlined" aria-hidden="true">
          chevron_left
        </span>
      </button>
      <button
        type="button"
        className="sl-btn sl-next"
        aria-label="Foto berikutnya"
        disabled={i === items.length - 1}
        onClick={(e) => {
          tahan(e);
          go(i + 1);
        }}
      >
        <span className="material-symbols-outlined" aria-hidden="true">
          chevron_right
        </span>
      </button>
      <div className="sl-dots">
        {items.map((s, k) => (
          <button
            key={s.src}
            type="button"
            className="sl-dot"
            aria-label={`Slide ${k + 1}`}
            aria-current={k === i ? "true" : undefined}
            onClick={(e) => {
              tahan(e);
              go(k);
            }}
          />
        ))}
      </div>
    </div>
  );
}
