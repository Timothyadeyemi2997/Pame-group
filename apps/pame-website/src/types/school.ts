import type { NavLink } from "./navigation";

export type IconName = "graduation-cap" | "trophy" | "sparkles";

export interface MediaImage {
  src: string;
  alt: string;
}

export interface Partner {
  name: string;
  logo: string;
  width: number;
  height: number;
}

export interface WhyChooseUsItem {
  icon: IconName;
  /** Full card title. */
  title: string;
  /** Part of the title shown in the brand colour. */
  highlight: string;
  description: string;
  href: string;
  /** Which corner holds the circular arrow button. */
  arrowPosition: "top" | "bottom";
}

export interface Subject {
  id: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  /** 1-5. Only provide when the rating is authentic. */
  rating?: number;
  /** Optional image path. Initials are shown when omitted. */
  avatar?: string;
}

export interface ProfileVideo {
  id: string;
  title: string;
  poster: string;
  /** YouTube video id. Loaded only after the visitor clicks play. */
  youtubeId?: string;
  /** Self-hosted video file (for example /videos/intro.mp4). */
  src?: string;
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

export interface SectionVisibility {
  partners: boolean;
  whyChooseUs: boolean;
  subjects: boolean;
  profileVideos: boolean;
  testimonials: boolean;
  admissionCta: boolean;
}

export interface SchoolConfig {
  identity: {
    id: string;
    name: string;
    slogan: string;
    /** Optional logo image. When omitted, the name is rendered as a wordmark. */
    logo?: string;
    favicon?: string;
    /** Domains served by this school (used for shared deployments). */
    domains?: string[];
  };

  branding: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
  };

  contact: {
    email: string;
    phone: string;
    address: string;
  };

  /** Destinations in the existing School Management SaaS. */
  links: {
    admission: string;
    login: string;
  };

  social: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
  };

  statistics: {
    teachers: string;
    students: string;
    accreditation: string;
  };

  navigation: NavLink[];
  sections: SectionVisibility;

  hero: {
    title: string;
    description: string;
    image: MediaImage;
    /** Images for the hero slideshow. When omitted, `image` is shown on its own. */
    images?: MediaImage[];
    primaryCtaLabel: string;
    secondaryCta: NavLink;
  };

  partners: Partner[];

  whyChooseUs: {
    tab: string;
    title: string;
    description: string;
    items: WhyChooseUsItem[];
  };

  subjects: {
    tab: string;
    title: string;
    description: string;
    items: Subject[];
    image: MediaImage;
  };

  profileVideos: {
    tab: string;
    title: string;
    description: string;
    items: ProfileVideo[];
  };

  testimonials: {
    tab: string;
    title: string;
    description: string;
    items: Testimonial[];
    /** Decorative photo shown behind the section. */
    image: MediaImage;
  };

  admissionCta: {
    title: string;
    label: string;
  };

  footer: {
    columns: FooterColumn[];
    copyright: string;
    legalLinks: NavLink[];
  };

  about: {
    title: string;
    intro: string;
    /** Photo shown beside the school story. */
    image: MediaImage;
    history: string;
    mission: string;
    vision: string;
    values: { title: string; description: string }[];
  };

  admission: {
    title: string;
    intro: string;
    steps: { title: string; description: string }[];
    requirements: string[];
  };
}