import { Fragment } from "react";
import { cn } from "@/lib/utils";

/** Renders "\n" in a string as a line break on sm+ screens (a space on mobile). */
export function Lines({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          <span className="sm:block">{line}</span>
        </Fragment>
      ))}
    </>
  );
}

/** The vertical blue label that sits on the left edge of a section. */
export function SideTab({ label, className }: { label: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute left-0 top-16 hidden w-6 items-center justify-center rounded-r-lg bg-primary py-4 lg:flex lg:top-24",
        className,
      )}
    >
      <span className="rotate-180 text-[10px] font-medium uppercase tracking-wider text-white [writing-mode:vertical-rl]">
        {label}
      </span>
    </span>
  );
}

interface SectionTitleProps {
  title: string;
  description?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

export default function SectionTitle({
  title,
  description,
  tone = "light",
  align = "left",
  className,
}: SectionTitleProps) {
  const dark = tone === "dark";

  return (
    <div
      className={cn(
        align === "center"
          ? "text-center"
          : "flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-10",
        className,
      )}
    >
      <h2
        className={cn(
          "text-3xl font-medium leading-[1.3] tracking-tight sm:text-4xl lg:text-[40px]",
          dark ? "text-white" : "text-ink",
        )}
      >
        <Lines text={title} />
      </h2>
      {description && (
        <p
          className={cn(
            "max-w-xs text-[13px] leading-relaxed md:mt-2",
            dark ? "text-neutral-400" : "text-muted",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}