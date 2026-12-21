import type { Metadata } from "next";
import { getMessages, setRequestLocale } from "next-intl/server";
import { schoolConfig } from "@/config";
import AdmissionCTA from "@/components/sections/AdmissionCTA";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";

type Props = { params: Promise<{ locale: string }> };

type AboutCopy = {
  metaTitle: string;
  title: string;
  intro: string;
  storyHeading: string;
  history: string;
  missionHeading: string;
  mission: string;
  visionHeading: string;
  vision: string;
  valuesHeading: string;
  values: { title: string; description: string }[];
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const messages = await getMessages({ locale });
  const copy = (messages.Pages as { about: AboutCopy }).about;
  return { title: copy.metaTitle, description: copy.intro };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = await getMessages();
  const about = (messages.Pages as { about: AboutCopy }).about;
  const cta = (messages.Home as { admissionCta: { title: string; label: string } }).admissionCta;
  const { links, admissionCta } = schoolConfig;

  return (
    <>
      <PageHeader title={about.title} description={about.intro} />

      <section className="py-14 lg:py-20">
        <Container className="max-w-4xl">
          <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">{about.storyHeading}</h2>
          <p className="mt-4 text-base leading-relaxed text-muted">{about.history}</p>
        </Container>
      </section>

      <section className="pb-14 lg:pb-20">
        <Container className="grid gap-4 md:grid-cols-2">
          <Card className="p-7">
            <h2 className="text-xl font-medium">{about.missionHeading}</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{about.mission}</p>
          </Card>
          <Card className="p-7">
            <h2 className="text-xl font-medium">{about.visionHeading}</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{about.vision}</p>
          </Card>
        </Container>
      </section>

      <section className="pb-14 lg:pb-20">
        <Container>
          <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">{about.valuesHeading}</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((value, index) => (
              <li key={value.title}>
                <Card className="h-full p-6">
                  <span className="text-xs text-primary">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-lg font-medium">{value.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">{value.description}</p>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <AdmissionCTA content={{ ...admissionCta, ...cta }} href={links.admission} />
    </>
  );
}