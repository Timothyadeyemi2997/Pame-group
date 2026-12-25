import type { CSSProperties, ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Work_Sans } from "next/font/google";

import { NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  setRequestLocale,
} from "next-intl/server";
import { hasLocale } from "next-intl";

import "../globals.css";

import { schoolConfig } from "@/config";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CookieConsent from "@/components/layout/CookieConsent";
import PageTransition from "@/components/layout/PageTransition";
import { routing } from "@/i18n/routing";

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${schoolConfig.identity.name} | ${schoolConfig.identity.slogan}`,
    template: `%s | ${schoolConfig.identity.name}`,
  },
  description: schoolConfig.hero.description,
  icons: schoolConfig.identity.favicon
    ? { icon: schoolConfig.identity.favicon }
    : undefined,
  openGraph: {
    type: "website",
    siteName: schoolConfig.identity.name,
    title: schoolConfig.identity.name,
    description: schoolConfig.hero.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: schoolConfig.branding.primary,
};

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{
    locale: string;
  }>;
};

type CommonMessages = {
  skipToContent: string;
  navigation: Record<string, string>;
  footer: {
    Explore: string;
    Admissions: string;
    "Privacy Policy": string;
    "Terms of Use": string;
    copyright: string;
  };
};

function localizeHref(href: string, locale: string) {
  if (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("#") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  ) {
    return href;
  }

  const path = href.startsWith("/") ? href : `/${href}`;

  return `/${locale}${path === "/" ? "" : path}`;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();
  const common = messages.Common as CommonMessages;

  const {
    identity,
    branding,
    navigation,
    links,
    contact,
    social,
    footer,
  } = schoolConfig;

  const brandVars = {
    "--primary": branding.primary,
    "--secondary": branding.secondary,
    "--background": branding.background,
    "--text": branding.text,
  } as CSSProperties;

  const translatedNavigation = navigation.map((item) => ({
    ...item,
    label: common.navigation[item.label] ?? item.label,
    href: localizeHref(item.href, locale),
  }));

  const translatedFooter = {
    ...footer,

    columns: footer.columns.map((column) => ({
      ...column,
      title:
        common.footer[
          column.title as "Explore" | "Admissions"
        ] ?? column.title,

      links: column.links.map((item) => ({
        ...item,
        label: common.navigation[item.label] ?? item.label,
        href: localizeHref(item.href, locale),
      })),
    })),

    legalLinks: footer.legalLinks.map((item) => ({
      ...item,
      label:
        common.footer[
          item.label as "Privacy Policy" | "Terms of Use"
        ] ?? item.label,
      href: localizeHref(item.href, locale),
    })),

    copyright: common.footer.copyright,
  };

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={workSans.variable}
      style={brandVars}
    >
      <body className="min-h-screen antialiased">
        <NextIntlClientProvider messages={messages}>
          <a
            href="#main"
            className="sr-only z-60 rounded-full bg-primary px-4 py-2 text-sm text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            {common.skipToContent}
          </a>

          <Navbar
            schoolName={identity.name}
            logo={identity.logo}
            links={translatedNavigation}
            loginHref={links.login}
          />

          <main id="main">{children}</main>

          <Footer
            schoolName={identity.name}
            logo={identity.logo}
            address={contact.address}
            social={social}
            footer={translatedFooter}
          />

          <CookieConsent />
          <PageTransition />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}