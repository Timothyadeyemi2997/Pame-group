"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type Choice = "accepted" | "rejected";

interface CookieBannerProps {
  title: string;
  message: string;
  acceptLabel: string;
  rejectLabel: string;
}

const STORAGE_KEY = "cookie-consent";
const ONE_YEAR = 60 * 60 * 24 * 365;

/** Reads the saved choice, e.g. before loading analytics: getCookieConsent() === "accepted". */
export function getCookieConsent(): Choice | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "accepted" || value === "rejected" ? value : null;
  } catch {
    return null;
  }
}

export default function CookieBanner({
  title,
  message,
  acceptLabel,
  rejectLabel,
}: CookieBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (getCookieConsent() !== null) return;
    const timer = window.setTimeout(() => setVisible(true), 800);
    return () => window.clearTimeout(timer);
  }, []);

  const choose = (choice: Choice) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Storage can be blocked; the cookie below still records the choice.
    }
    document.cookie = `${STORAGE_KEY}=${choice}; max-age=${ONE_YEAR}; path=/; samesite=lax`;
    window.dispatchEvent(new CustomEvent("cookie-consent-change", { detail: choice }));
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-labelledby="cookie-title"
          aria-describedby="cookie-message"
          className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-2xl rounded-2xl bg-secondary p-5 text-white shadow-2xl sm:p-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <p id="cookie-title" className="text-base font-medium">
            {title}
          </p>
          <p id="cookie-message" className="mt-2 text-[13px] leading-relaxed text-neutral-300">
            {message}
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => choose("rejected")}
              className="rounded-full border border-white/30 px-6 py-2.5 text-sm font-medium transition hover:bg-white/10"
            >
              {rejectLabel}
            </button>
            <button
              type="button"
              onClick={() => choose("accepted")}
              className="rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
            >
              {acceptLabel}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}