"use client";

import { usePathname } from "next/navigation";
import { ChevronDown, Globe } from "lucide-react";
import AppLink from "@/components/ui/AppLink";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import MobileMenu from "./MobileMenu";
import { cn } from "@/lib/utils";
import type { NavLink } from "@/types/navigation";

interface NavbarProps {
  schoolName: string;
  logo?: string;
  links: NavLink[];
  loginHref: string;
}

export default function Navbar({ schoolName, logo, links, loginHref }: NavbarProps) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur">
      <Container className="relative flex h-16 items-center justify-between sm:h-20 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Logo name={schoolName} logo={logo} />

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {links.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <AppLink
                key={link.href + link.label}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "text-[15px] transition-colors hover:text-ink",
                  active ? "font-medium text-ink" : "text-muted",
                )}
              >
                {link.label}
              </AppLink>
            );
          })}
        </nav>

        <div className="hidden items-center gap-6 justify-self-end lg:flex">
          <button
            type="button"
            aria-label="Language: English"
            className="flex items-center gap-1.5 text-[15px] text-ink"
          >
            <Globe aria-hidden className="size-18px" strokeWidth={1.5} />
            Eng
            <ChevronDown aria-hidden className="size-3.5" />
          </button>
          <Button href={loginHref} size="sm">
            Login
          </Button>
        </div>

        <MobileMenu links={links} loginHref={loginHref} />
      </Container>
    </header>
  );
}