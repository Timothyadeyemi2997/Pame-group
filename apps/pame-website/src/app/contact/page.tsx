import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { schoolConfig } from "@/config";
import AppLink from "@/components/ui/AppLink";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${schoolConfig.identity.name}.`,
};

export default function ContactPage() {
  const { contact, links, identity } = schoolConfig;

  const items: { icon: LucideIcon; label: string; value: string; href?: string }[] = [
    { icon: MapPin, label: "Address", value: contact.address },
    { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { icon: Phone, label: "Phone", value: contact.phone, href: `tel:${contact.phone}` },
  ];

  return (
    <>
      <PageHeader
        title="Contact Us"
        description={`We would love to hear from you. Reach ${identity.name} using the details below.`}
      />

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
              Apply for Admission
            </Button>
            <Button href={`mailto:${contact.email}`} variant="link">
              Send us an email
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}