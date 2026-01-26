import Image from "next/image";
import { VIDEOS } from "@/data/videos";

export default function ResultsVideos() {
  return (
    <section className="bg-black text-white py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Hasil Pemasangan Sentra Autoglass
        </h2>

        <p className="text-gray-300 mb-10 max-w-2xl">
          Cuplikan proses kerja dan hasil akhir pemasangan kaca depan,
          baik di workshop maupun home service.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {VIDEOS.map((video) => (
            <a
              key={video.id}
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden rounded-xl bg-gray-900"
            >
              <Image
                src={video.thumbnail}
                alt={video.title}
                width={400}
                height={250}
                className="w-full h-[220px] object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />

              {/* overlay */}
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center">
                  ▶
                </div>
              </div>

              <div className="p-4">
                <p className="text-sm text-gray-300">{video.label}</p>
                <h3 className="font-semibold text-white">
                  {video.title}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
