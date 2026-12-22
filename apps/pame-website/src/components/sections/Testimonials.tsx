import Image from "next/image";
import { Star } from "lucide-react";
import Container from "@/components/ui/Container";
import FloatingMedia from "@/components/ui/FloatingMedia";
import SectionTitle, { SideTab } from "@/components/ui/SectionTitle";
import { cn, getInitials } from "@/lib/utils";
import type { SchoolConfig, Testimonial } from "@/types/school";

interface TestimonialsProps {
  content: SchoolConfig["testimonials"];
}

/** Desktop column count per row, so every card fits inside the page width. */
const DESKTOP_COLUMNS: Record<number, string> = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
};

function Rating({ value }: { value: number }) {
  return (
    <div role="img" aria-label={`Rated ${value} out of 5`} className="mt-1 flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden
          className={cn(
            "size-3",
            i < value ? "fill-yellow-400 text-yellow-400" : "fill-neutral-200 text-neutral-200",
          )}
        />
      ))}
    </div>
  );
}

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <li className="w-[300px] shrink-0 sm:w-[340px] lg:w-auto">
      <figure className="flex h-full flex-col rounded-2xl border border-black/5 bg-surface p-6">
        <blockquote className="text-[15px] leading-relaxed text-muted">{item.quote}</blockquote>
        <hr className="my-5 mt-auto border-black/10" />
        <figcaption className="flex items-center gap-3">
          {item.avatar ? (
            <Image
              src={item.avatar}
              alt=""
              width={40}
              height={40}
              className="size-10 rounded-full object-cover"
            />
          ) : (
            <span
              aria-hidden
              className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/10 text-sm font-medium text-primary"
            >
              {getInitials(item.name)}
            </span>
          )}
          <div>
            <p className="text-sm font-medium text-ink">{item.name}</p>
            <p className="text-[11px] text-muted">{item.role}</p>
            {item.rating !== undefined && <Rating value={item.rating} />}
          </div>
        </figcaption>
      </figure>
    </li>
  );
}

export default function Testimonials({ content }: TestimonialsProps) {
  const rows = [content.items.slice(0, 3), content.items.slice(3)].filter((row) => row.length > 0);

  return (
    <section className="relative isolate overflow-hidden py-16 lg:py-24">
      {/* Decorative background photo with a light overlay so text stays readable */}
      <FloatingMedia variant="drift" className="absolute inset-0 -z-20">
        <Image
          src={content.image.src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </FloatingMedia>
      <div aria-hidden className="absolute inset-0 -z-10 bg-background/85" />

      <SideTab label={content.tab} />
      <Container>
        <SectionTitle align="center" title={content.title} />

        <div className="mt-10 space-y-4 lg:mt-14">
          {rows.map((row, index) => (
            <div
              key={index}
              className="no-scrollbar -mx-4 overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:overflow-visible lg:px-0"
            >
              <ul
                className={cn(
                  "flex w-max gap-4 lg:grid lg:w-full",
                  DESKTOP_COLUMNS[row.length] ?? "lg:grid-cols-3",
                )}
              >
                {row.map((item) => (
                  <TestimonialCard key={item.id} item={item} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}