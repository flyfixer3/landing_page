"use client";

import { useEffect, useRef } from "react";
import { VIDEOS } from "@/data/videos";

export default function ResultsVideos() {
  const refs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const videos = refs.current.filter(Boolean) as HTMLVideoElement[];
    if (!videos.length) return;

    // Play/Pause otomatis saat terlihat (biar hemat & cepat)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const v = entry.target as HTMLVideoElement;

          if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
            v.play().catch(() => {});
          } else {
            v.pause();
          }
        });
      },
      { threshold: [0, 0.4, 1] }
    );

    videos.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);

  return (
    <section className="bg-black text-white py-16" id="results">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
          Hasil Kerja Sentra (Video Singkat)
        </h2>

        <p className="mt-2 text-sm md:text-base text-white/75 max-w-2xl">
          Video diputar otomatis saat terlihat untuk menjaga performa. Cocok untuk
          landing page Google Ads (cepat & ringan).
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {VIDEOS.map((x, idx) => (
            <div
              key={x.id}
              className="overflow-hidden rounded-2xl bg-white/5 border border-white/10"
            >
              <div className="relative">
                <video
                  ref={(el) => {
                    refs.current[idx] = el;
                  }}
                  className="h-[360px] w-full object-cover"
                  src={x.mp4}
                  muted
                  loop
                  playsInline
                  preload="none"
                />

                <div className="absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1 text-xs text-white">
                  {x.label}
                </div>
              </div>

              <div className="p-4">
                <div className="text-sm font-semibold">{x.title}</div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-4 text-xs text-white/60">
          Tips: nanti kalau sudah ada 3 video berbeda, tinggal ganti field mp4 di
          data/videos.ts.
        </p>
      </div>
    </section>
  );
}
