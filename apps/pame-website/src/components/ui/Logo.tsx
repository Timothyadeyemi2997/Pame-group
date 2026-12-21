import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  name: string;
  /** Optional logo image. When omitted the name is shown as a wordmark. */
  logo?: string;
  className?: string;
}

/** School wordmark: first word in the brand colour, the rest in the text colour. */
export default function Logo({ name, logo, className }: LogoProps) {
  const [first, ...rest] = name.split(" ");

  return (
    <Link href="/" aria-label={`${name} home`} className={cn("inline-flex items-start", className)}>
      {logo ? (
        <Image src={logo} alt={name} width={140} height={40} priority className="h-8 w-auto sm:h-10" />
      ) : (
        <span className="text-xl font-medium tracking-tight sm:text-2xl">
          <span className="text-primary">{first}</span>
          {rest.length > 0 && <span className="text-ink"> {rest.join(" ")}</span>}
        </span>
      )}
      {!logo && (
        <svg
          aria-hidden
          viewBox="0 0 12 12"
          className="ml-0.5 mt-0.5 size-3 text-primary"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        >
          <path d="M1 5.5 4 6.5M4 2.5 6.5 5M8 1l.5 3.5" />
        </svg>
      )}
    </Link>
  );
}