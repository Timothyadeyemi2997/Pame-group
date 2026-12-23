"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import AppLink from "@/components/ui/AppLink";
import Button from "@/components/ui/Button";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import { isActivePath } from "@/lib/locale-path";
import type { NavLink } from "@/types/navigation";
import LanguageSwitcher from "./languageSwitcher";

interface MobileMenuProps {
  links: NavLink[];
  loginHref: string;
}

export default function MobileMenu({ links, loginHref }: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  const pathname = usePathname();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const visible = open && !isDesktop;

  useEffect(() => {
    if (!visible) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);

    return () => document.removeEventListener("keydown", onKeyDown);
  }, [visible]);

  // Close the menu after navigating (including a language switch).
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const close = () => setOpen(false);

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
              className="mx-auto flex max-w-[1200px] flex-col px-4 pb-6 pt-2 sm:px-6"
            >
              {links.map((link) => {
                const active = isActivePath(pathname, link.href);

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
                <LanguageSwitcher placement="top" />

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