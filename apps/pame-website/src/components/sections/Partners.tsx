import Image from "next/image";
import Container from "@/components/ui/Container";
import type { Partner } from "@/types/school";

interface PartnersProps {
  partners: Partner[];
}

export default function Partners({ partners }: PartnersProps) {
  return (
    <section aria-label="Our partners" className="noise bg-primary py-8 sm:py-10 lg:py-12">
      <Container>
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14 lg:justify-between">
          {partners.map((partner) => (
            <li key={partner.name}>
              <Image
                src={partner.logo}
                alt={partner.name}
                width={partner.width}
                height={partner.height}
                className="h-7 w-auto sm:h-9 lg:h-10"
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}