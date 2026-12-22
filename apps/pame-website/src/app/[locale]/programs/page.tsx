import { getMessages, setRequestLocale } from "next-intl/server";

import { schoolConfig } from "@/config";

import Hero from "@/components/sections/Hero";
import Partners from "@/components/sections/Partners";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Subjects from "@/components/sections/Subjects";
import ProfileVideos from "@/components/sections/ProfileVideos";
import Testimonials from "@/components/sections/Testimonials";
import AdmissionCTA from "@/components/sections/AdmissionCTA";
import { RevealSections } from "@/components/ui/Reveal";

type HomeMessages = {
  hero: {
    title: string;
    description: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    imageAlt: string;
  };
  whyChooseUs: {
    tab: string;
    title: string;
    description: string;
    items: {
      title: string;
      highlight: string;
      description: string;
    }[];
  };
  subjects: {
    tab: string;
    title: string;
    description: string;
    imageAlt: string;
    items: Record<
      string,
      {
        title: string;
        description: string;
      }
    >;
  };
  profileVideos: {
    tab: string;
    title: string;
    description: string;
    items: Record<string, { title: string }>;
  };
  testimonials: {
    tab: string;
    title: string;
    description: string;
    items: Record<string, { quote: string }>;
  };
  admissionCta: {
    title: string;
    label: string;
  };
};

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

function localizeHref(href: string, locale: string) {
  if (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("#") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  ) {
    return href;
  }

  const path = href.startsWith("/") ? href : `/${href}`;

  return `/${locale}${path === "/" ? "" : path}`;
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;

  setRequestLocale(locale);

  const messages = await getMessages();
  const copy = messages.Home as HomeMessages;

  const { hero, statistics, links, sections } = schoolConfig;

  const translatedHero = {
    ...hero,
    title: copy.hero.title,
    description: copy.hero.description,
    primaryCtaLabel: copy.hero.primaryCtaLabel,
    secondaryCta: {
      ...hero.secondaryCta,
      label: copy.hero.secondaryCtaLabel,
      href: localizeHref(hero.secondaryCta.href, locale),
    },
    image: {
      ...hero.image,
      alt: copy.hero.imageAlt,
    },
  };

  const translatedWhyChooseUs = {
    ...schoolConfig.whyChooseUs,
    tab: copy.whyChooseUs.tab,
    title: copy.whyChooseUs.title,
    description: copy.whyChooseUs.description,
    items: schoolConfig.whyChooseUs.items.map((item, index) => ({
      ...item,
      ...copy.whyChooseUs.items[index],
      href: localizeHref(item.href, locale),
    })),
  };

  const translatedSubjects = {
    ...schoolConfig.subjects,
    tab: copy.subjects.tab,
    title: copy.subjects.title,
    description: copy.subjects.description,
    image: {
      ...schoolConfig.subjects.image,
      alt: copy.subjects.imageAlt,
    },
    items: schoolConfig.subjects.items.map((item) => ({
      ...item,
      ...copy.subjects.items[item.id],
    })),
  };

  const translatedVideos = {
    ...schoolConfig.profileVideos,
    tab: copy.profileVideos.tab,
    title: copy.profileVideos.title,
    description: copy.profileVideos.description,
    items: schoolConfig.profileVideos.items.map((item) => ({
      ...item,
      ...copy.profileVideos.items[item.id],
    })),
  };

  const translatedTestimonials = {
    ...schoolConfig.testimonials,
    tab: copy.testimonials.tab,
    title: copy.testimonials.title,
    description: copy.testimonials.description,
    items: schoolConfig.testimonials.items.map((item) => ({
      ...item,
      ...copy.testimonials.items[item.id],
    })),
  };

  const translatedAdmissionCta = {
    ...schoolConfig.admissionCta,
    ...copy.admissionCta,
  };

  return (
    <RevealSections>
      <Hero
        hero={translatedHero}
        statistics={statistics}
        admissionHref={links.admission}
      />

      {sections.partners && (
        <Partners partners={schoolConfig.partners} />
      )}

      {sections.whyChooseUs && (
        <WhyChooseUs content={translatedWhyChooseUs} />
      )}

      {sections.subjects && (
        <Subjects content={translatedSubjects} />
      )}

      {sections.profileVideos && (
        <ProfileVideos content={translatedVideos} />
      )}

      {sections.testimonials && (
        <Testimonials content={translatedTestimonials} />
      )}

      {sections.admissionCta && (
        <AdmissionCTA
          content={translatedAdmissionCta}
          href={links.admission}
        />
      )}
    </RevealSections>
  );
}