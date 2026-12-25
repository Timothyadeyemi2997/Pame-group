"use client";

import { motion } from "motion/react";

interface LoadingScreenProps {
  text: string;
}

/** Full-screen welcome message with a looping progress bar underneath. */
export default function LoadingScreen({ text }: LoadingScreenProps) {
  return (
    <motion.div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-100 flex flex-col items-center justify-center gap-6 bg-background px-6 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <p className="text-2xl font-medium tracking-tight text-ink sm:text-3xl">{text}</p>

      <div className="h-1.5 w-56 overflow-hidden rounded-full bg-primary/15 sm:w-72">
        <motion.div
          className="h-full w-1/3 rounded-full bg-primary"
          initial={{ x: "-100%" }}
          animate={{ x: "300%" }}
          transition={{ duration: 1.2, ease: "easeInOut", repeat: Infinity }}
        />
      </div>
    </motion.div>
  );
}