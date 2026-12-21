import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import type { SchoolConfig } from "@/types/school";

interface AdmissionCTAProps {
  content: SchoolConfig["admissionCta"];
  /** Admission destination in the SaaS. */
  href: string;
}

export default function AdmissionCTA({ content, href }: AdmissionCTAProps) {
  return (
    <section className="py-4">
      <Container>
        <div className="noise flex flex-col gap-8 rounded-2xl bg-secondary px-6 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-12 sm:py-14 lg:px-14 lg:py-16">
          <h2 className="text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl lg:text-[52px]">
            {content.title}
          </h2>
          <Button href={href} withArrow className="self-start sm:self-auto">
            {content.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}