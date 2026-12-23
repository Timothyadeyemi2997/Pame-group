import { routing } from "@/i18n/routing";

const locales: readonly string[] = routing.locales;

/**
 * Same page in another language: "/en/about" -> "/fr/about".
 * Paths without a language prefix get one added.
 */
export function switchLocalePath(pathname: string, target: string): string {
  const parts = pathname.split("/");

  if (locales.includes(parts[1])) {
    parts[1] = target;
  } else {
    parts.splice(1, 0, target);
  }

  return parts.join("/") || `/${target}`;
}

/**
 * Is this nav link the current page? The home link ("/en") only matches the
 * home page itself, because every other page also starts with "/en".
 */
export function isActivePath(pathname: string, href: string): boolean {
  const current = pathname.replace(/\/$/, "") || "/";
  const target = href.replace(/\/$/, "") || "/";
  const isHome = target === "/" || locales.includes(target.slice(1));

  return isHome ? current === target : current === target || current.startsWith(`${target}/`);
}