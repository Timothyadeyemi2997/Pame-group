"use client";

import { Children, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds to wait before the animation starts. */
  delay?: number;
}

/** Fades and slides its content in the first time it scrolls into view. */
export default function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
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