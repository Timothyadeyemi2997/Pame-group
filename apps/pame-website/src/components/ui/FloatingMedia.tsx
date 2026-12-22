"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

type Variant = "float" | "drift";

interface FloatingMediaProps {
  children: ReactNode;
  className?: string;
  /** "float" bobs up and down on the spot; "drift" slowly zooms and sways (backgrounds). */
  variant?: Variant;
  /** Seconds for one full cycle. */
  duration?: number;
}

/** Gives an image a gentle looping motion without changing its layout. */
export default function FloatingMedia({
  children,
  className,
  variant = "float",
  duration,
}: FloatingMediaProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const animate =
    variant === "float"
      ? { y: [0, -12, 0] }
      : { scale: [1.05, 1.12, 1.05], x: [0, -14, 0] };

  return (
    <motion.div
      className={className}
      animate={animate}
      transition={{
        duration: duration ?? (variant === "float" ? 6 : 24),
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
}