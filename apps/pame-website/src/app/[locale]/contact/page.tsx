import type { Metadata } from "next";
import { getMessages, setRequestLocale } from "next-intl/server";
import { Mail, MapPin, Phone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { schoolConfig } from "@/config";
import AppLink from "@/components/ui/AppLink";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import PageHeader from "@/components/ui/PageHeader";

type Props = { params: Promise<{ locale: string }> };

type ContactCopy = {
  title: string;
  intro: string;
  address: string;
  email: string;
  phone: string;
  apply: string;
  sendEmail: string;
};

async function getCopy(locale: string) {
  const messages = await getMessages({ locale });
  const copy = (messages.Pages as { contact: ContactCopy }).contact;
  // Plain replace: the school name is filled in here, not by next-intl.
  return { ...copy, intro: copy.intro.replace("{name}", schoolConfig.identity.name) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const copy = await getCopy(locale);
  return { title: copy.title, description: copy.intro };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const copy = await getCopy(locale);
  const { contact, links } = schoolConfig;

  const items: { icon: LucideIcon; label: string; value: string; href?: string }[] = [
    { icon: MapPin, label: copy.address, value: contact.address },
    { icon: Mail, label: copy.email, value: contact.email, href: `mailto:${contact.email}` },
    { icon: Phone, label: copy.phone, value: contact.phone, href: `tel:${contact.phone}` },
  ];

  return (
    <>
      <PageHeader title={copy.title} description={copy.intro} />

      <Reveal>
        <section className="py-14 lg:py-20">
          <Container>
            <ul className="grid gap-4 md:grid-cols-3">
              {items.map(({ icon: Icon, label, value, href }) => (
                <li key={label}>
                  <Card className="h-full p-7">
                    <Icon aria-hidden className="size-8 text-primary" strokeWidth={1.25} />
                    <h2 className="mt-5 text-lg font-medium">{label}</h2>
                    {href ? (
                      <AppLink
                        href={href}
                        className="mt-2 inline-block break-all text-[15px] text-muted transition-colors hover:text-primary"
                      >
                        {value}
                      </AppLink>
                    ) : (
                      <p className="mt-2 text-[15px] text-muted">{value}</p>
                    )}
                  </Card>
                </li>
              ))}
            </ul>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Button href={links.admission} withArrow>
                {copy.apply}
              </Button>
              <Button href={`mailto:${contact.email}`} variant="link">
                {copy.sendEmail}
              </Button>
            </div>
          </Container>
        </section>
      </Reveal>
    </>
  );
}