"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import type { MediaImage } from "@/types/school";

interface HeroSliderProps {
  images: MediaImage[];
  /** Alt text for the slides (already translated). A "1/4" counter is added. */
  alt: string;
}

/** Seconds each image stays before sliding to the next. */
const SLIDE_MS = 5000;
const SIZES = "(min-width: 1024px) 560px, 100vw";

const variants = {
  enter: (direction: number) => ({ x: direction > 0 ? "100%" : "-100%" }),
  center: { x: 0 },
  exit: (direction: number) => ({ x: direction > 0 ? "-100%" : "100%" }),
};

const roundButton =
  "grid size-11 place-items-center rounded-full border border-neutral-200 text-[#2B3A55] transition-colors hover:bg-neutral-50 sm:size-12";

export default function HeroSlider({ images, alt }: HeroSliderProps) {
  const count = images.length;
  const reduceMotion = useReducedMotion();

  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);

  const autoplay = !paused && !reduceMotion && count > 1;

  const go = useCallback(
    (step: number) => setSlide(([current]) => [(current + step + count) % count, step]),
    [count],
  );

  // Advance after a few seconds; the timer restarts after every change,
  // including manual ones, so a click never causes an instant second jump.
  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setTimeout(() => go(1), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [autoplay, index, go]);

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={alt}
      className="relative aspect-4/3 w-full overflow-hidden rounded-[28px]"
    >
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
          aria-live={autoplay ? "off" : "polite"}
        >
          <Image
            src={images[index].src}
            alt={`${alt} ${index + 1}/${count}`}
            fill
            priority={index === 0}
            sizes={SIZES}
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Load the other slides ahead of time so they never pop in half-loaded */}
      <div aria-hidden className="pointer-events-none absolute size-0 overflow-hidden opacity-0">
        {images.slice(1).map((image) => (
          <Image key={image.src} src={image.src} alt="" fill loading="eager" sizes={SIZES} />
        ))}
      </div>

      {/* Notched corners from the design */}
      <span aria-hidden className="absolute right-0 top-0 z-10 h-8 w-16 rounded-bl-[24px] bg-background sm:h-10 sm:w-20" />
      <span aria-hidden className="absolute bottom-0 left-0 z-10 h-8 w-16 rounded-tr-[24px] bg-background sm:h-10 sm:w-20" />

      {count > 1 && (
        <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2 rounded-full bg-white p-2 shadow-lg sm:bottom-5 sm:right-5">
          <button
            type="button"
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            onClick={() => setPaused((value) => !value)}
            className={roundButton}
          >
            {paused ? (
              <Play aria-hidden className="ml-0.5 size-4 fill-current" />
            ) : (
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M9 6v12M15 6v12" />
              </svg>
            )}
          </button>

          <button
            type="button"
            aria-label="Previous image"
            onClick={() => go(-1)}
            className={roundButton}
          >
            <ChevronLeft aria-hidden className="size-5" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            aria-label="Next image"
            onClick={() => go(1)}
            className="grid size-11 place-items-center rounded-full bg-[#0B2A6F] text-white transition-colors hover:bg-[#111111] sm:size-12"
          >
            <ChevronRight aria-hidden className="size-5" strokeWidth={1.75} />
          </button>
        </div>
      )}
    </div>
  );
}