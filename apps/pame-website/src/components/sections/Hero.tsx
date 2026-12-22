import Image from "next/image";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import FloatingMedia from "@/components/ui/FloatingMedia";
import { Lines } from "@/components/ui/SectionTitle";
import type { SchoolConfig } from "@/types/school";

interface HeroProps {
  hero: SchoolConfig["hero"];
  statistics: SchoolConfig["statistics"];
  admissionHref: string;
}

function StatValue({ value }: { value: string }) {
  const hasPlus = value.endsWith("+");
  return (
    <>
      {hasPlus ? value.slice(0, -1) : value}
      {hasPlus && <span className="text-primary">+</span>}
    </>
  );
}

export default function Hero({ hero, statistics, admissionHref }: HeroProps) {
  const stats = [
    { value: statistics.teachers, label: "Teachers" },
    { value: statistics.students, label: "Students" },
    { value: statistics.accreditation, label: "Accreditation" },
  ];

  return (
    <section className="py-8 sm:py-12 lg:py-16">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div>
          <h1 className="text-4xl font-medium leading-[1.25] tracking-tight sm:text-5xl lg:text-[52px]">
            <Lines text={hero.title} />
          </h1>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
            {hero.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button href={admissionHref} withArrow>
              {hero.primaryCtaLabel}
            </Button>
            <Button href={hero.secondaryCta.href} variant="link">
              {hero.secondaryCta.label}
            </Button>
          </div>

          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dd className="order-1 text-3xl font-medium text-ink sm:text-[34px]">
                  <StatValue value={stat.value} />
                </dd>
                <dt className="mt-1 text-sm text-muted">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <FloatingMedia className="mx-auto w-full max-w-xl lg:max-w-none">
          <div className="relative aspect-4/3 w-full overflow-hidden rounded-[28px]">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
            {/* Notched corners from the design */}
            <span aria-hidden className="absolute right-0 top-0 h-8 w-16 rounded-bl-[24px] bg-background sm:h-10 sm:w-20" />
            <span aria-hidden className="absolute bottom-0 left-0 h-8 w-16 rounded-tr-[24px] bg-background sm:h-10 sm:w-20" />
          </div>
        </FloatingMedia>
      </Container>
    </section>
  );
}