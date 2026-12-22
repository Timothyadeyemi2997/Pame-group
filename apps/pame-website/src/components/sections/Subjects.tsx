import Image from "next/image";
import Container from "@/components/ui/Container";
import FloatingMedia from "@/components/ui/FloatingMedia";
import SectionTitle, { SideTab } from "@/components/ui/SectionTitle";
import type { SchoolConfig } from "@/types/school";

interface SubjectsProps {
  content: SchoolConfig["subjects"];
}

export default function Subjects({ content }: SubjectsProps) {
  return (
    <section className="noise relative bg-secondary py-16 text-white lg:py-24">
      <SideTab label={content.tab} />
      <Container>
        <SectionTitle tone="dark" title={content.title} description={content.description} />

        <div className="mt-10 grid gap-12 lg:mt-12 lg:grid-cols-2 lg:items-end">
          <ol className="space-y-7">
            {content.items.map((subject, index) => (
              <li key={subject.id}>
                <div className="flex items-baseline gap-3">
                  <span className="text-xs text-[color-mix(in_srgb,var(--primary)_70%,white)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-lg font-medium sm:text-xl">{subject.title}</h3>
                </div>
                <p className="mt-2 max-w-md text-[13px] leading-relaxed text-neutral-400">
                  {subject.description}
                </p>
              </li>
            ))}
          </ol>

          {/* The whole browser frame floats together with the photo */}
          <FloatingMedia className="mx-auto w-full max-w-[520px] lg:ml-auto lg:mr-0">
            <div className="relative pt-7">
              {/* Browser-tab decoration from the design */}
              <div
                aria-hidden
                className="absolute left-4 top-0 flex h-9 w-44 items-center gap-1.5 rounded-t-2xl bg-white/10 px-4"
              >
                <span className="size-2 rounded-full bg-red-400" />
                <span className="size-2 rounded-full bg-yellow-400" />
                <span className="size-2 rounded-full bg-green-400" />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                <Image
                  src={content.image.src}
                  alt={content.image.alt}
                  fill
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="object-cover"
                />
              </div>
              <div aria-hidden className="mx-8 h-6 rounded-b-3xl bg-white/10" />
            </div>
          </FloatingMedia>
        </div>
      </Container>
    </section>
  );
}