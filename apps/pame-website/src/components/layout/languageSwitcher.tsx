"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Globe } from "lucide-react";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { switchLocalePath } from "@/lib/locale-path";

const LANGUAGES: Record<string, { code: string; label: string }> = {
  en: { code: "EN", label: "English" },
  fr: { code: "FR", label: "Français" },
};

interface LanguageSwitcherProps {
  /** Which way the menu opens: "bottom" under the button, "top" above it. */
  placement?: "bottom" | "top";
  className?: string;
}

export default function LanguageSwitcher({
  placement = "bottom",
  className,
}: LanguageSwitcherProps) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const current = LANGUAGES[locale] ?? { code: locale.toUpperCase(), label: locale };

  const choose = (target: string) => {
    setOpen(false);
    if (target === locale) return;

    // Remembered so a visit to "/" later opens in the same language.
    document.cookie = `NEXT_LOCALE=${target}; path=/; max-age=31536000; samesite=lax`;
    router.push(switchLocalePath(pathname, target));
  };

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        aria-label={`Language: ${current.label}`}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
        className="flex items-center gap-1.5 text-[15px] text-ink transition-colors hover:text-primary"
      >
        <Globe aria-hidden className="size-[18px]" strokeWidth={1.5} />
        <span>{current.code}</span>
        <ChevronDown
          aria-hidden
          className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: placement === "bottom" ? -5 : 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: placement === "bottom" ? -5 : 5 }}
            transition={{ duration: 0.15 }}
            className={cn(
              "absolute z-50 min-w-36 overflow-hidden rounded-xl border border-black/10 bg-background p-1 shadow-lg",
              placement === "bottom" ? "right-0 top-full mt-3" : "bottom-full left-0 mb-2",
            )}
          >
            {routing.locales.map((code) => {
              const item = LANGUAGES[code] ?? { code: code.toUpperCase(), label: code };
              const selected = code === locale;

              return (
                <li key={code}>
                  <button
                    type="button"
                    lang={code}
                    aria-current={selected ? "true" : undefined}
                    onClick={() => choose(code)}
                    className={cn(
                      "flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-primary/10 hover:text-primary",
                      selected ? "font-semibold text-primary" : "text-muted",
                    )}
                  >
                    <span>{item.label}</span>
                    {selected && <span aria-hidden>✓</span>}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}