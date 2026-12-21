import type { CSSProperties, ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Work_Sans } from "next/font/google";
import "./globals.css";
import { schoolConfig } from "@/config";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${schoolConfig.identity.name} | ${schoolConfig.identity.slogan}`,
    template: `%s | ${schoolConfig.identity.name}`,
  },
  description: schoolConfig.hero.description,
  icons: schoolConfig.identity.favicon ? { icon: schoolConfig.identity.favicon } : undefined,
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

export default function RootLayout({ children }: { children: ReactNode }) {
  const { identity, branding, navigation, links, contact, social, footer } = schoolConfig;

  const brandVars = {
    "--primary": branding.primary,
    "--secondary": branding.secondary,
    "--background": branding.background,
    "--text": branding.text,
  } as CSSProperties;

  return (
    <html lang="en" className={workSans.variable} style={brandVars}>
      <body className="min-h-screen antialiased">
        <a
          href="#main"
          className="sr-only z-60 rounded-full bg-primary px-4 py-2 text-sm text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Navbar
          schoolName={identity.name}
          logo={identity.logo}
          links={navigation}
          loginHref={links.login}
        />
        <main id="main">{children}</main>
        <Footer
          schoolName={identity.name}
          logo={identity.logo}
          address={contact.address}
          social={social}
          footer={footer}
        />
      </body>
    </html>
  );
}