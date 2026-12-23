"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import { Lines, SideTab } from "@/components/ui/SectionTitle";
import VideoCard from "@/components/ui/VideoCard";
import { cn } from "@/lib/utils";
import type { SchoolConfig } from "@/types/school";

interface ProfileVideosProps {
  content: SchoolConfig["profileVideos"];
}

interface CarouselState {
  index: number;
  atStart: boolean;
  atEnd: boolean;
}

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}

export default function ProfileVideos({ content }: ProfileVideosProps) {
  const { items } = content;

  const scrollerRef = useRef<HTMLDivElement>(null);

  const [state, setState] = useState<CarouselState>({
    index: 0,
    atStart: true,
    atEnd: items.length < 2,
  });

  const sync = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const max = el.scrollWidth - el.clientWidth;
    const ratio = max > 0 ? el.scrollLeft / max : 0;

    const next: CarouselState = {
      index: Math.round(ratio * (items.length - 1)),
      atStart: el.scrollLeft <= 2,
      atEnd: max <= 2 || el.scrollLeft >= max - 2,
    };

    setState((prev) =>
      prev.index === next.index &&
      prev.atStart === next.atStart &&
      prev.atEnd === next.atEnd
        ? prev
        : next,
    );
  }, [items.length]);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const observer = new ResizeObserver(sync);
    observer.observe(el);

    return () => observer.disconnect();
  }, [sync]);

  const step = (direction: 1 | -1) => {
    const el = scrollerRef.current;
    const card = el?.firstElementChild as HTMLElement | null;

    if (!el || !card) return;

    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;

    el.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: scrollBehavior(),
    });
  };

  const goTo = (index: number) => {
    const el = scrollerRef.current;
    if (!el) return;

    const max = el.scrollWidth - el.clientWidth;
    const ratio = items.length > 1 ? index / (items.length - 1) : 0;

    el.scrollTo({
      left: max * ratio,
      behavior: scrollBehavior(),
    });
  };

  const arrowBase =
    "grid size-10 place-items-center rounded-full border transition sm:size-12";

  const arrowEnabled =
    "border-primary text-primary hover:bg-primary/5";

  const arrowDisabled =
    "cursor-default border-transparent bg-neutral-200 text-neutral-500";

  return (
    <section className="relative py-12 lg:py-16">
      <SideTab label={content.tab} />

      <Container>
        <div className="flex items-center justify-between gap-6">
          <h2 className="text-3xl font-medium leading-[1.3] tracking-tight sm:text-4xl lg:text-[40px]">
            <Lines text={content.title} />
          </h2>

          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <button
              type="button"
              aria-label="Previous videos"
              onClick={() => step(-1)}
              disabled={state.atStart}
              className={cn(
                arrowBase,
                state.atStart ? arrowDisabled : arrowEnabled,
              )}
            >
              <ArrowLeft />
            </button>

            <button
              type="button"
              aria-label="Next videos"
              onClick={() => step(1)}
              disabled={state.atEnd}
              className={cn(
                arrowBase,
                state.atEnd ? arrowDisabled : arrowEnabled,
              )}
            >
              <ArrowRight />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          onScroll={sync}
          className="mt-8 flex snap-x snap-mandatory scroll-pl-8 gap-5 overflow-x-auto px-8 py-3 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, index) => (
            // A div, not a button: VideoCard already contains its own play
            // button, and HTML does not allow a button inside a button.
            <div
              key={item.id}
              className="w-[240px] shrink-0 snap-start sm:w-[280px] lg:w-[320px]"
              onClick={() => goTo(index)}
            >
              <VideoCard video={item} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}