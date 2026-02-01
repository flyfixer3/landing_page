"use client";

import { useEffect, useRef } from "react";
import { VIDEOS } from "@/data/videos";

export default function ResultsVideos() {
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const videos = refs.current.filter(Boolean) as HTMLVideoElement[];
    if (!videos.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const v = entry.target as HTMLVideoElement;
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            v.play().catch(() => {});
          } else {
            v.pause();
          }
        });
      },
      { threshold: [0, 0.5, 1] }
    );

    videos.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = 320;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-secondary py-16 md:py-20" id="process">
      <div className="mx-auto max-w-5xl px-5">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-xl font-semibold text-secondary-foreground md:text-2xl">
              How we work
            </h2>
            <p className="mt-2 max-w-md text-sm text-secondary-foreground/60">
              Real footage from our workshops. No stock videos.
            </p>
          </div>

          <div className="hidden gap-2 md:flex">
            <button
              onClick={() => scroll("left")}
              className="flex h-9 w-9 items-center justify-center text-secondary-foreground/50 transition-colors hover:text-secondary-foreground"
              aria-label="Scroll left"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => scroll("right")}
              className="flex h-9 w-9 items-center justify-center text-secondary-foreground/50 transition-colors hover:text-secondary-foreground"
              aria-label="Scroll right"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="mt-8 flex gap-3 overflow-x-auto pb-4 hide-scrollbar snap-x snap-mandatory"
        >
          {VIDEOS.map((x, idx) => (
            <div
              key={x.id}
              className="flex-shrink-0 w-[240px] md:w-[260px] snap-start overflow-hidden bg-secondary-foreground/5"
            >
              <div className="relative aspect-[9/16]">
                <video
                  ref={(el) => {
                    refs.current[idx] = el;
                  }}
                  className="h-full w-full object-cover"
                  src={x.mp4}
                  muted
                  loop
                  playsInline
                  preload="none"
                />
              </div>
              <div className="p-3">
                <p className="text-xs text-secondary-foreground/70">{x.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
