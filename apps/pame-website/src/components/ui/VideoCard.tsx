"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import type { ProfileVideo } from "@/types/school";
import { cn } from "@/lib/utils";

interface VideoCardProps {
  video: ProfileVideo;
  className?: string;
}

/**
 * Click-to-load video. Only the poster image is loaded up front; the embed
 * (or video element) is created after the visitor presses play.
 */
export default function VideoCard({ video, className }: VideoCardProps) {
  const [playing, setPlaying] = useState(false);
  const playable = Boolean(video.youtubeId || video.src);

  return (
    <div
      className={cn(
        "relative aspect-[5/3] overflow-hidden rounded-2xl bg-neutral-200",
        className,
      )}
    >
      {playing && video.youtubeId ? (
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
          title={video.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : playing && video.src ? (
        <video
          className="absolute inset-0 size-full object-cover"
          src={video.src}
          poster={video.poster}
          controls
          autoPlay
          playsInline
        />
      ) : (
        <>
          <Image
            src={video.poster}
            alt={video.title}
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 60vw, 85vw"
            className="object-cover"
          />
          <button
            type="button"
            onClick={() => setPlaying(true)}
            disabled={!playable}
            aria-label={playable ? `Play video: ${video.title}` : `${video.title} (video not available yet)`}
            className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-lg transition enabled:hover:scale-105 disabled:cursor-default sm:size-16"
          >
            <span className="grid size-9 place-items-center rounded-full bg-primary text-white sm:size-10">
              <Play aria-hidden className="ml-0.5 size-4 fill-current" />
            </span>
          </button>
        </>
      )}
    </div>
  );
}

// the  video links
// https://ik.imagekit.io/klassico/first-video.mp4
// https://ik.imagekit.io/klassico/second-video.mp4