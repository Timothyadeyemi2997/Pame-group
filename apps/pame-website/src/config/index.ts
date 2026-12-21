import type { SchoolConfig } from "@/types/school";
import { schoolConfig as schoolA } from "./schools/school-a";
import { schoolConfig as schoolB } from "./schools/school-b";

const schools: Record<string, SchoolConfig> = {
  [schoolA.identity.id]: schoolA,
  [schoolB.identity.id]: schoolB,
};

/** Returns the configuration for a school id (defaults to NEXT_PUBLIC_SCHOOL_ID). */
export function getSchoolConfig(
  id: string = process.env.NEXT_PUBLIC_SCHOOL_ID ?? "school-a",
): SchoolConfig {
  const config = schools[id];
  if (!config) {
    throw new Error(
      `Unknown school "${id}". Add it to src/config/schools/ and register it in src/config/index.ts.`,
    );
  }
  return config;
}

/**
 * For a future shared deployment: resolve the school from the request host.
 * Today this reads the local configs; it can later be swapped for a public,
 * read-only SaaS endpoint without changing callers.
 */
export function getSchoolConfigByHost(host: string): SchoolConfig | undefined {
  const normalised = host.replace(/:\d+$/, "").replace(/^www\./, "").toLowerCase();
  return Object.values(schools).find((school) =>
    school.identity.domains?.some((domain) => domain.toLowerCase() === normalised),
  );
}

/** The school this deployment is built for. */
export const schoolConfig: SchoolConfig = getSchoolConfig();