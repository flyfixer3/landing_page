export type ResultVideo = {
  id: string;
  title: string;
  label: string;
  mp4: string;
  poster?: string; // optional, boleh kosong dulu
  igUrl?: string;  // optional, kalau mau link ke IG
};

export const VIDEOS: ResultVideo[] = [
  {
    id: "v1",
    title: "Proses Pemasangan Kaca Depan",
    label: "Workshop",
    mp4: "/videos/videos_1.mp4",
    igUrl:"https://www.instagram.com/reel/DQJvhZjEZY3/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
  },
  {
    id: "v2",
    title: "Quality Check Setelah Pemasangan",
    label: "Quality Check",
    mp4: "/videos/videos_1.mp4",
  },
  {
    id: "v3",
    title: "Hasil Akhir (Rapi & Aman)",
    label: "Finished",
    mp4: "/videos/videos_1.mp4",
  },
];
