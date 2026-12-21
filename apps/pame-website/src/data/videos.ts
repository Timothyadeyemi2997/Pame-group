import type { ProfileVideo } from "@/types/school";

// Posters are placeholders. Add a `youtubeId` (or a self-hosted `src`) to make
// the play button load a video. Nothing is loaded until the visitor clicks play.
export const videos: ProfileVideo[] = [
  {
    id: "campus-life",
    title: "Campus life at UP School",
    poster: "/images/video-1.svg",
    // youtubeId: "YOUR_YOUTUBE_ID",
  },
  {
    id: "meet-our-students",
    title: "Meet our students",
    poster: "/images/video-2.svg",
  },
  {
    id: "learning-by-doing",
    title: "Learning by doing",
    poster: "/images/video-3.svg",
  },
];