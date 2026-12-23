import type { Metadata } from "next";
import Image from "next/image";
import { getMessages, setRequestLocale } from "next-intl/server";
import { schoolConfig } from "@/config";
import AdmissionCTA from "@/components/sections/AdmissionCTA";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import FloatingMedia from "@/components/ui/FloatingMedia";
import PageHeader from "@/components/ui/PageHeader";

type Props = {
  params: Promise<{ locale: string }>;
};

type HomeMessages = {
  subjects: {
    title: string;
    description: string;
    imageAlt: string;
    items: Record<string, { title: string; description: string }>;
  };
  admissionCta: { title: string; label: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const messages = await getMessages({ locale });
  const { subjects } = messages.Home as HomeMessages;

  return { title: subjects.title, description: subjects.description };
}

export default async function ProgramsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = await getMessages();
  const copy = messages.Home as HomeMessages;
  const { subjects, links, admissionCta } = schoolConfig;

  return (
    <>
      <PageHeader title={copy.subjects.title} description={copy.subjects.description} />

      <Reveal>
        <section className="py-14 lg:py-20">
          <Container className="grid items-start gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            <ol className="grid gap-4 sm:grid-cols-2">
              {subjects.items.map((subject, index) => {
                const item = { ...subject, ...copy.subjects.items[subject.id] };

                return (
                  <li key={subject.id}>
                    <Card className="h-full p-6">
                      <span className="text-xs text-primary">{String(index + 1).padStart(2, "0")}</span>
                      <h2 className="mt-2 text-xl font-medium">{item.title}</h2>
                      <p className="mt-3 text-[13px] leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </Card>
                  </li>
                );
              })}
            </ol>

            <FloatingMedia>
              <div className="relative aspect-4/3 overflow-hidden rounded-3xl">
                <Image
                  src={subjects.image.src}
                  alt={copy.subjects.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 480px, 100vw"
                  className="object-cover"
                />
              </div>
            </FloatingMedia>
          </Container>
        </section>
      </Reveal>

      <AdmissionCTA
        content={{ ...admissionCta, ...copy.admissionCta }}
        href={links.admission}
      />
    </>
  );
}