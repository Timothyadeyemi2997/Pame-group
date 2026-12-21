import { ArrowUpRight, GraduationCap, Sparkles, Trophy } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import AppLink from "@/components/ui/AppLink";
import Container from "@/components/ui/Container";
import SectionTitle, { SideTab } from "@/components/ui/SectionTitle";
import { cn, splitHighlight } from "@/lib/utils";
import type { IconName, SchoolConfig } from "@/types/school";

interface WhyChooseUsProps {
  content: SchoolConfig["whyChooseUs"];
}

const icons: Record<IconName, LucideIcon> = {
  "graduation-cap": GraduationCap,
  trophy: Trophy,
  sparkles: Sparkles,
};

export default function WhyChooseUs({ content }: WhyChooseUsProps) {
  return (
    <section className="relative py-16 lg:py-24">
      <SideTab label={content.tab} />
      <Container>
        <SectionTitle title={content.title} description={content.description} />

        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {content.items.map((item, index) => {
            const Icon = icons[item.icon];
            const [before, highlight, after] = splitHighlight(item.title, item.highlight);
            const arrowTop = item.arrowPosition === "top";

            const iconNode = (
              <Icon aria-hidden className="size-10 text-ink sm:size-11" strokeWidth={1.25} />
            );
            const textNode = (
              <div>
                <h3 className="text-xl font-medium leading-snug text-ink lg:text-[22px]">
                  {before}
                  {highlight && <span className="text-primary">{highlight}</span>}
                  {after}
                </h3>
                <p className="mt-3 text-[13px] leading-relaxed text-muted">{item.description}</p>
              </div>
            );

            return (
              <li
                key={item.title}
                className={cn(
                  "group relative flex min-h-[280px] flex-col justify-between gap-8 overflow-hidden rounded-3xl border border-black/5 bg-surface p-6 sm:p-7",
                  index === content.items.length - 1 &&
                    content.items.length % 2 === 1 &&
                    "md:col-span-2 lg:col-span-1",
                )}
              >
                {arrowTop ? (
                  <>
                    {iconNode}
                    {textNode}
                  </>
                ) : (
                  <>
                    {textNode}
                    {iconNode}
                  </>
                )}

                <AppLink
                  href={item.href}
                  aria-label={`Learn more: ${item.title}`}
                  className={cn(
                    "absolute right-0 grid size-[88px] place-items-center bg-background",
                    arrowTop ? "top-0 rounded-bl-[28px]" : "bottom-0 rounded-tl-[28px]",
                  )}
                >
                  <span className="grid size-16 place-items-center rounded-full border border-primary/70 text-primary transition group-hover:bg-primary group-hover:text-white">
                    <ArrowUpRight aria-hidden className="size-7" strokeWidth={1.25} />
                  </span>
                </AppLink>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
