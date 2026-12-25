"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { SchoolConfig } from "@/types/school";

interface PartnersProps {
  partners: SchoolConfig["partners"];
}

/** Logos are drawn a little larger than their configured size. */
const SCALE = 0.80;

function Logo({ partner }: { partner: SchoolConfig["partners"][number] }) {
  return (
    <div className="flex h-10 items-center rounded-2xl bg-opacity px-5 shadow-sm">
      <Image
        src={partner.logo}
        alt={partner.name}
        width={Math.round(partner.width * SCALE)}
        height={Math.round(partner.height * SCALE)}
        className="object-contain"
      />
    </div>
  );
}

export default function Partners({ partners }: PartnersProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <section aria-label="Partners" className="bg-primary py-7 sm:py-9">
        <ul className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-4 px-4">
          {partners.map((partner) => (
            <li key={partner.name}>
              <Logo partner={partner} />
            </li>
          ))}
        </ul>
      </section>
    );
  }

  // One "half" is long enough to fill wide screens; the track holds two
  // identical halves so sliding by -50% loops seamlessly.
  const half = [...partners, ...partners];
  const track = [...half, ...half];

  return (
    <section aria-label="Partners" className="overflow-hidden bg-primary py-7 sm:py-9">
      <div className="[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <motion.ul
          className="flex w-max items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: half.length * 3.5, ease: "linear", repeat: Infinity }}
        >
          {track.map((partner, index) => (
            <li
              key={`${partner.name}-${index}`}
              className="px-4 sm:px-6"
              aria-hidden={index >= half.length || undefined}
            >
              {/* Each logo swells and settles in turn as the strip slides */}
              <motion.div
                animate={{ scale: [1, 1.3, 1] }}
                transition={{
                  duration: 3,
                  ease: "easeInOut",
                  repeat: Infinity,
                  delay: (index % partners.length) * 0.4,
                }}
              >
                <Logo partner={partner} />
              </motion.div>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}