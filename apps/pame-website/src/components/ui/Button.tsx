import type { ReactNode } from "react";
import { MoveRight } from "lucide-react";
import AppLink from "./AppLink";
import { cn } from "@/lib/utils";

interface ButtonProps {
  href: string;
  variant?: "primary" | "link";
  size?: "sm" | "md";
  /** Adds the long right arrow used in the design. */
  withArrow?: boolean;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}

const base = "inline-flex items-center justify-center gap-2 font-medium transition";

const variants = {
  primary: "rounded-full bg-primary text-white hover:brightness-110 active:brightness-95",
  link: "text-primary underline underline-offset-4 hover:opacity-80",
};

const sizes = {
  sm: "h-9 px-5 text-sm",
  md: "h-11 px-6 text-sm",
};

export default function Button({
  href,
  variant = "primary",
  size = "md",
  withArrow = false,
  className,
  children,
  onClick,
}: ButtonProps) {
  return (
    <AppLink
      href={href}
      onClick={onClick}
      className={cn(base, variants[variant], variant === "primary" && sizes[size], className)}
    >
      {children}
      {withArrow && <MoveRight aria-hidden className="size-5" strokeWidth={1.25} />}
    </AppLink>
  );
}