
import AppLink from "@/components/ui/AppLink";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import type { SchoolConfig } from "@/types/school";

interface FooterProps {
  schoolName: string;
  logo?: string;
  address: string;
  social: SchoolConfig["social"];
  footer: SchoolConfig["footer"];
}

function FacebookIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-18px" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-18px"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-18px" fill="currentColor">
      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
    </svg>
  );
}

export default function Footer({
  schoolName,
  logo,
  address,
  social,
  footer,
}: FooterProps) {
  const socials = [
    { label: "Facebook", href: social.facebook, icon: <FacebookIcon /> },
    { label: "Instagram", href: social.instagram, icon: <InstagramIcon /> },
    { label: "Twitter", href: social.twitter, icon: <TwitterIcon /> },
  ].filter((item) => item.href);

  return (
    <footer className="mt-12 bg-background pb-8 lg:mt-16">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <Logo name={schoolName} logo={logo} />

            <p className="mt-3 max-w-14rem text-xs leading-relaxed text-muted">
              {address}
            </p>

            <ul className="mt-4 flex items-center gap-4 text-primary">
              {socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    aria-label={`${schoolName} on ${item.label}`}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="transition hover:opacity-70"
                  >
                    {item.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-8 sm:grid-cols-4"
          >
            {footer.columns.map((column) => (
              <div key={column.title}>
                <h2 className="mb-4 text-sm font-semibold text-ink">
                  {column.title}
                </h2>

                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={`${link.href}-${link.label}`}>
                      <AppLink
                        href={link.href}
                        className="text-sm text-muted transition hover:text-primary"
                      >
                        {link.label}
                      </AppLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-black/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">
            {footer.copyright}
          </p>

          <nav aria-label="Legal" className="flex flex-wrap gap-5">
            {footer.legalLinks.map((link) => (
              <AppLink
                key={`${link.href}-${link.label}`}
                href={link.href}
                className="text-xs text-muted transition hover:text-primary"
              >
                {link.label}
              </AppLink>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
