export type VideoItem = {
  id: string;
  title: string;
  // nanti bisa YouTube embed URL / MP4 URL
  embedUrl?: string;
  posterUrl?: string; // thumbnail
};

export const VIDEOS: VideoItem[] = [
  { id: "v1", title: "Proses pemasangan", posterUrl: "/placeholders/video-1.webp" },
  { id: "v2", title: "Quality check", posterUrl: "/placeholders/video-2.webp" },
  { id: "v3", title: "Hasil akhir", posterUrl: "/placeholders/video-3.webp" },
];
