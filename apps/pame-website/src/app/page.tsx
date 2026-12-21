import { schoolConfig } from "@/config";
import Hero from "@/components/sections/Hero";
import Partners from "@/components/sections/Partners";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Subjects from "@/components/sections/Subjects";
import ProfileVideos from "@/components/sections/ProfileVideos";
import Testimonials from "@/components/sections/Testimonials";
import AdmissionCTA from "@/components/sections/AdmissionCTA";

export default function HomePage() {
  const { hero, statistics, links, sections } = schoolConfig;

  return (
    <>
      <Hero hero={hero} statistics={statistics} admissionHref={links.admission} />
      {sections.partners && <Partners partners={schoolConfig.partners} />}
      {sections.whyChooseUs && <WhyChooseUs content={schoolConfig.whyChooseUs} />}
      {sections.subjects && <Subjects content={schoolConfig.subjects} />}
      {sections.profileVideos && <ProfileVideos content={schoolConfig.profileVideos} />}
      {sections.testimonials && <Testimonials content={schoolConfig.testimonials} />}
      {sections.admissionCta && (
        <AdmissionCTA content={schoolConfig.admissionCta} href={links.admission} />
      )}
    </>
  );
}