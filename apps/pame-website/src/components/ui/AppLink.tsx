import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";
import { isExternalUrl } from "@/lib/utils";

type AppLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
};

/**
 * Internal routes use next/link. Absolute URLs (the SaaS admission and login
 * pages), mailto: and tel: links use a plain anchor so the browser redirects.
 */
export default function AppLink({ href, children, ...rest }: AppLinkProps) {
  if (isExternalUrl(href)) {
    return (
      <a href={href} rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}