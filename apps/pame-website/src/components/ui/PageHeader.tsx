import Container from "./Container";
import { Lines } from "./SectionTitle";

interface PageHeaderProps {
  title: string;
  description?: string;
}

/** Dark banner used at the top of the internal pages. */
export default function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <section className="noise bg-secondary py-14 text-white sm:py-20">
      <Container>
        <h1 className="text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
          <Lines text={title} />
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-300">
            {description}
          </p>
        )}
      </Container>
    </section>
  );
}