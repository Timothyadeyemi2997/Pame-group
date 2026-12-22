import type { ProfileVideo } from "@/types/school";

const IMAGEKIT = "https://ik.imagekit.io/klassico";

/**
 * Videos for the "Discover Our School" carousel.
 * - `src` plays a self-hosted file (here, hosted on ImageKit) after the visitor presses play.
 * - A video with no `src` or `youtubeId` shows a disabled play button until one is added.
 * Posters use the programs photo for now; swap in a still from each video later.
 */
export const videos: ProfileVideo[] = [
  {
    id: "campus-life",
    title: "Campus life at PAME Group of School",
    poster: `${IMAGEKIT}/programs.jpg`,
    src: `${IMAGEKIT}/first-video.mp4`,
  },
  {
    id: "meet-our-students",
    title: "Meet our students",
    poster: `${IMAGEKIT}/programs.jpg`,
    src: `${IMAGEKIT}/second-video.mp4`,
  },
  {
    id: "learning-by-doing",
    title: "Learning by doing",
    poster: `${IMAGEKIT}/programs.jpg`,
  },
];