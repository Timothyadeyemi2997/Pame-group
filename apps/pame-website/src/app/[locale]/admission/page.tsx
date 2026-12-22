import type { Metadata } from "next";
import { getMessages, setRequestLocale } from "next-intl/server";
import { Check } from "lucide-react";
import { schoolConfig } from "@/config";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import PageHeader from "@/components/ui/PageHeader";

type Props = { params: Promise<{ locale: string }> };

type AdmissionCopy = {
  metaTitle: string;
  title: string;
  intro: string;
  stepsHeading: string;
  steps: { title: string; description: string }[];
  requirementsHeading: string;
  requirements: string[];
  apply: string;
  login: string;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const messages = await getMessages({ locale });
  const copy = (messages.Pages as { admission: AdmissionCopy }).admission;
  return { title: copy.metaTitle, description: copy.intro };
}

export default async function AdmissionPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = await getMessages();
  const admission = (messages.Pages as { admission: AdmissionCopy }).admission;
  const { links } = schoolConfig;

  return (
    <>
      <PageHeader title={admission.title} description={admission.intro} />

      <Reveal>
        <section className="py-14 lg:py-20">
          <Container className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <div>
              <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">{admission.stepsHeading}</h2>
              <ol className="mt-8 space-y-4">
                {admission.steps.map((step, index) => (
                  <li key={step.title}>
                    <Card className="flex gap-5 p-6">
                      <span className="grid size-10 shrink-0 place-items-center rounded-full border border-primary/70 text-sm text-primary">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="text-lg font-medium">{step.title}</h3>
                        <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{step.description}</p>
                      </div>
                    </Card>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">{admission.requirementsHeading}</h2>
              <ul className="mt-8 space-y-3">
                {admission.requirements.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-muted">
                    <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Button href={links.admission} withArrow>
                  {admission.apply}
                </Button>
                <Button href={links.login} variant="link">
                  {admission.login}
                </Button>
              </div>
            </div>
          </Container>
        </section>
      </Reveal>
    </>
  );
}