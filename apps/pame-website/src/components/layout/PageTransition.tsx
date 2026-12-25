"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { AnimatePresence } from "motion/react";
import LoadingScreen from "@/components/ui/LoadingScreen";

/** The loading screen stays at least this long, so it never just flashes. */
const MIN_VISIBLE_MS = 700;
/** Safety net: hide it even if the new page never reports in. */
const MAX_VISIBLE_MS = 8000;

/**
 * Shows the welcome loading screen between pages: it appears when an internal
 * link is clicked and goes away once the new page has loaded.
 */
export default function PageTransition() {
  const t = useTranslations("Loading");
  const pathname = usePathname();

  const [visible, setVisible] = useState(false);
  const active = useRef(false);
  const startedAt = useRef(0);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };

  const hide = () => {
    active.current = false;
    clearTimers();
    setVisible(false);
  };

  // Start: any click on a link that leads to another page of this site.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor = (event.target as Element | null)?.closest("a");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;

      clearTimers();
      active.current = true;
      startedAt.current = Date.now();
      setVisible(true);
      timers.current.push(window.setTimeout(hide, MAX_VISIBLE_MS));
    };

    // Capture phase: runs before Next.js's own link handler, which marks the
    // click as handled and would otherwise make this listener skip it.
    document.addEventListener("click", onClick, true);

    return () => {
      document.removeEventListener("click", onClick, true);
      clearTimers();
    };
  }, []);

  // Finish: the address changed, so the new page is in place.
  useEffect(() => {
    if (!active.current) return;

    const wait = Math.max(MIN_VISIBLE_MS - (Date.now() - startedAt.current), 0);
    timers.current.push(window.setTimeout(hide, wait));
  }, [pathname]);

  return <AnimatePresence>{visible && <LoadingScreen text={t("welcome")} />}</AnimatePresence>;
}