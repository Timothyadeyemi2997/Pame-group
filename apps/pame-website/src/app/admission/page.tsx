import type { Metadata } from "next";
import { Check } from "lucide-react";
import { schoolConfig } from "@/config";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Admission",
  description: schoolConfig.admission.intro,
};

export default function AdmissionPage() {
  const { admission, links } = schoolConfig;

  return (
    <>
      <PageHeader title={admission.title} description={admission.intro} />

      <section className="py-14 lg:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">How to apply</h2>
            <ol className="mt-8 space-y-4">
              {admission.steps.map((step, index) => (
                <li key={step.title}>
                  <Card className="flex gap-5 p-6">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-primary/70 text-sm text-primary">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-medium">{step.title}</h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                        {step.description}
                      </p>
                    </div>
                  </Card>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">Requirements</h2>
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
                Apply for Admission
              </Button>
              <Button href={links.login} variant="link">
                Already have an account? Login
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}