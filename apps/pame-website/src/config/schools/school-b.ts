import type { SchoolConfig } from "@/types/school";
import { schoolConfig as schoolA } from "./school-a";

/**
 * Example second school. It reuses School A's layout and content, then
 * overrides identity, branding, contact details and SaaS links.
 * Replace the inherited text content (testimonials, videos, about, ...) with
 * this school's own before going live.
 */
const DESCRIPTION =
  "Pame group of school is committed to nurturing curious, confident learners.";

export const schoolConfig: SchoolConfig = {
  ...schoolA,

  identity: {
    id: "school-b",
    name: "Pame Group of School",
    slogan: "Learning for Life",
    favicon: "/icons/favicon.svg",
    domains: [],
  },

  branding: {
    primary: "#1808a5",
    secondary: "#000000",
    background: "#ffffff",
    text: "#ffffff",
  },

  contact: {
    email: "hello@pamegroupofschool.com",
    phone: "+2348000000001",
    address: "Victoria Island, Lagos, Nigeria",
  },

  links: {
    admission: "https://app.example.com/admission/school-b",
    login: "https://app.example.com/login/school-b",
  },

  hero: {
    ...schoolA.hero,
    title: "Learning for Life\nStarts Here",
    description: DESCRIPTION,
  },

  whyChooseUs: { ...schoolA.whyChooseUs, description: DESCRIPTION },

  footer: {
    ...schoolA.footer,
    copyright: "©2026 Bright Future Academy. All rights reserved",
  },
};