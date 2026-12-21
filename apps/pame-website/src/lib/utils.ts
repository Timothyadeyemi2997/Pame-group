/** Joins class names, ignoring falsy values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** True for absolute URLs, mailto: and tel: links. */
export function isExternalUrl(href: string): boolean {
  return /^(https?:)?\/\//i.test(href) || href.startsWith("mailto:") || href.startsWith("tel:");
}

/** Splits `text` into [before, highlight, after] around the first match of `highlight`. */
export function splitHighlight(text: string, highlight: string): [string, string, string] {
  const index = highlight ? text.indexOf(highlight) : -1;
  if (index < 0) return [text, "", ""];
  return [text.slice(0, index), highlight, text.slice(index + highlight.length)];
}

export function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}