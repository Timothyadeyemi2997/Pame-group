import type { Metadata } from "next";
import Image from "next/image";
import { schoolConfig } from "@/config";
import AdmissionCTA from "@/components/sections/AdmissionCTA";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Learning Program",
  description: schoolConfig.subjects.description,
};

export default function ProgramsPage() {
  const { subjects, links, admissionCta } = schoolConfig;

  return (
    <>
      <PageHeader title={subjects.title} description={subjects.description} />

      <section className="py-14 lg:py-20">
        <Container className="grid items-start gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <ol className="grid gap-4 sm:grid-cols-2">
            {subjects.items.map((subject, index) => (
              <li key={subject.id}>
                <Card className="h-full p-6">
                  <span className="text-xs text-primary">{String(index + 1).padStart(2, "0")}</span>
                  <h2 className="mt-2 text-xl font-medium">{subject.title}</h2>
                  <p className="mt-3 text-[13px] leading-relaxed text-muted">
                    {subject.description}
                  </p>
                </Card>
              </li>
            ))}
          </ol>

          <div className="relative aspect-4/3 overflow-hidden rounded-3xl">
            <Image
              src={subjects.image.src}
              alt={subjects.image.alt}
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <AdmissionCTA content={admissionCta} href={links.admission} />
    </>
  );
}