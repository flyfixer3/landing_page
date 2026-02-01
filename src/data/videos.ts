export type ResultVideo = {
  id: string;
  title: string;
  label: string;
  mp4: string;
  poster?: string;
  igUrl?: string;
};

export const VIDEOS: ResultVideo[] = [
  {
    id: "v1",
    title: "Removing the old glass",
    label: "",
    mp4: "/videos/videos_1.mp4",
    igUrl: "https://www.instagram.com/reel/DQJvhZjEZY3/"
  },
  {
    id: "v2",
    title: "Cleaning the frame",
    label: "",
    mp4: "/videos/videos_1.mp4",
  },
  {
    id: "v3",
    title: "Applying sealant",
    label: "",
    mp4: "/videos/videos_1.mp4",
  },
  {
    id: "v4",
    title: "Installing new glass",
    label: "",
    mp4: "/videos/videos_1.mp4",
  },
];
