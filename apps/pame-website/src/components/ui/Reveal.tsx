"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds to wait before the animation starts. */
  delay?: number;
}

/**
 * Fades and slides its content in once it has scrolled into view.
 *
 * The position is checked on scroll instead of relying on an intersection
 * observer, so a section is also revealed when the visitor jumps past it
 * (anchor links, dragging the scrollbar, fast flicks on a phone).
 */
export default function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (shown || !el) return;

    let frame = 0;

    const check = () => {
      frame = 0;
      if (el.getBoundingClientRect().top < window.innerHeight - 60) {
        setShown(true);
      }
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(check);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [shown]);

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 32 }}
      animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

interface RevealSectionsProps {
  children: ReactNode;
  /** Number of leading children shown immediately (the hero is already on screen). */
  skip?: number;
}

/** Wraps each direct child (section) in <Reveal>, leaving the first ones alone. */
export function RevealSections({ children, skip = 1 }: RevealSectionsProps) {
  // toArray drops empty children (sections switched off in the config).
  return (
    <>
      {Children.toArray(children).map((child, index) =>
        index < skip ? child : <Reveal key={index}>{child}</Reveal>,
      )}
    </>
  );
}