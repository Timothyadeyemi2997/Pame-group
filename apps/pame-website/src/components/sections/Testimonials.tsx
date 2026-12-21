import Image from "next/image";
import { Star } from "lucide-react";
import AppLink from "@/components/ui/AppLink";
import Container from "@/components/ui/Container";
import SectionTitle, { SideTab } from "@/components/ui/SectionTitle";
import { cn, getInitials } from "@/lib/utils";
import type { SchoolConfig, Testimonial } from "@/types/school";

interface TestimonialsProps {
  content: SchoolConfig["testimonials"];
}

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
    <li className="w-[300px] shrink-0 sm:w-[340px] lg:w-[400px]">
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
    <section className="relative pb-12 pt-4 lg:pb-16 lg:pt-8">
      <SideTab label={content.tab} className="top-4 lg:top-8" />
      <Container>
        <SectionTitle align="center" title={content.title} />

        <div className="mt-10 space-y-4 lg:mt-14">
          {rows.map((row, index) => (
            <div
              key={index}
              className="no-scrollbar -mx-4 overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex lg:justify-center lg:overflow-hidden lg:px-0"
            >
              <ul className="flex w-max gap-4">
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