
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ChevronDown, Globe, Menu, X } from "lucide-react";
import AppLink from "@/components/ui/AppLink";
import Button from "@/components/ui/Button";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import type { NavLink } from "@/types/navigation";

interface MobileMenuProps {
  links: NavLink[];
  loginHref: string;
}

export default function MobileMenu({ links, loginHref }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState("EN");
  const [languageOpen, setLanguageOpen] = useState(false);

  const pathname = usePathname();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const visible = open && !isDesktop;

  const languages = [
    { code: "EN", label: "English" },
    { code: "FR", label: "Français" },
  ];

  useEffect(() => {
    if (!visible) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setLanguageOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => document.removeEventListener("keydown", onKeyDown);
  }, [visible]);

  const close = () => {
    setOpen(false);
    setLanguageOpen(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={visible}
        aria-controls="mobile-menu"
        aria-label={visible ? "Close menu" : "Open menu"}
        className="grid size-10 place-items-center rounded-full border border-black/10 text-ink transition-colors hover:text-primary lg:hidden"
      >
        {visible ? (
          <X aria-hidden className="size-5" />
        ) : (
          <Menu aria-hidden className="size-5" />
        )}
      </button>

      <AnimatePresence>
        {visible && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-0 top-full border-b border-black/5 bg-background shadow-lg lg:hidden"
          >
            <nav
              aria-label="Mobile"
              className="mx-auto flex max-w-1200px flex-col px-4 pb-6 pt-2 sm:px-6"
            >
              {links.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <AppLink
                    key={link.href + link.label}
                    href={link.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "border-b border-black/5 py-3.5 text-base transition-colors duration-200",
                      active
                        ? "font-medium text-primary"
                        : "text-muted hover:text-primary"
                    )}
                  >
                    {link.label}
                  </AppLink>
                );
              })}

              <div className="mt-5 flex items-center justify-between gap-4">
                {/* Language Selector */}
                <div className="relative">
                  <button
                    type="button"
                    aria-label="Select language"
                    aria-expanded={languageOpen}
                    aria-haspopup="true"
                    onClick={() =>
                      setLanguageOpen((value) => !value)
                    }
                    className="flex items-center gap-2 text-sm text-ink transition-colors hover:text-primary"
                  >
                    <Globe aria-hidden className="size-4" />

                    <span>{language}</span>

                    <ChevronDown
                      aria-hidden
                      className={cn(
                        "size-4 transition-transform duration-200",
                        languageOpen && "rotate-180"
                      )}
                    />
                  </button>

                  <AnimatePresence>
                    {languageOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        transition={{ duration: 0.15 }}
                        className="absolute bottom-full left-0 z-50 mb-2 min-w-36 overflow-hidden rounded-xl border border-black/10 bg-background p-1 shadow-lg"
                      >
                        {languages.map((item) => (
                          <button
                            key={item.code}
                            type="button"
                            onClick={() => {
                              setLanguage(item.code);
                              setLanguageOpen(false);
                            }}
                            className={cn(
                              "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-primary/10 hover:text-primary",
                              language === item.code
                                ? "font-semibold text-primary"
                                : "text-muted"
                            )}
                          >
                            <span>{item.label}</span>

                            {language === item.code && (
                              <span aria-hidden>✓</span>
                            )}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Login Button */}
                <Button href={loginHref} onClick={close}>
                  Login
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
