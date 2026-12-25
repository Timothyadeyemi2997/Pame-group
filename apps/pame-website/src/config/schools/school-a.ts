import type { SchoolConfig } from "@/types/school";
import { subjects } from "@/data/subjects";
import { testimonials } from "@/data/testimonials";
import { videos } from "@/data/videos";

// Replace these with the real SaaS URLs for this school.
const ADMISSION_URL = "https://app.example.com/admission/school-a";
const LOGIN_URL = "https://app.example.com/login/school-a";

const DESCRIPTION =
  "PAME school is a school that is committed to providing high quality education and implementing IT-based curriculum.";

export const schoolConfig: SchoolConfig = {
  identity: {
    id: "school-a",
    name: "PAME-GROUP OF SCHOOL",
    slogan: "Creating a Brilliant Future",
    favicon: "/icons/favicon.svg",
    domains: ["localhost"],
  },

  branding: {
    primary: "#0B2A6F", // navy blue
    secondary: "#111111", // black (dark sections) - unchanged
    background: "#CFE8F6", // light ocean blue
    text: "#171717", // black text - unchanged
  },

  contact: {
    email: "info@pamegroupofschool.com",
    phone: "+2348000000000",
    address: "20 Osaretin Street, Uzebbu quarters off Ehakpen Rd, Benin-city, Edo state.",
  },

  links: {
    admission: ADMISSION_URL,
    login: LOGIN_URL,
  },

  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    twitter: "https://twitter.com",
  },

  statistics: {
    teachers: "60+",
    students: "2,5k",
    accreditation: "A+",
  },

  navigation: [
    { label: "Home", href: "/" },
    { label: "Learning Program", href: "/programs" },
    { label: "About Us", href: "/about" },
    { label: "Admission", href: "/admission" },
  ],

  subjects: {
    tab: "Our subjects",
    title: "Explore Our Learning Programs",
    description: DESCRIPTION,
    items: subjects,
    image: {
      src: "https://ik.imagekit.io/klassico/programs.jpg",
      alt: "Students learning together",
    },
  },

  profileVideos: {
    tab: "Our videos",
    title: "Discover Our School",
    description: DESCRIPTION,
    items: videos,
  },

  testimonials: {
    tab: "Testimonials",
    title: "What Our Alumni Say",
    description:
      "Discover how our learning environment has helped students grow and achieve their goals.",
    items: testimonials,
    image: {
      src: "https://ik.imagekit.io/klassico/testimonials.jpg",
      alt: "",
    },
  },

  sections: {
    partners: true,
    whyChooseUs: true,
    subjects: true,
    profileVideos: true,
    testimonials: true,
    admissionCta: true,
  },

  // Admission call-to-action
  admissionCta: {
    title: "Ready to Create a Brilliant Future?",
    label: "Apply for Admission",
  },

  // Footer configuration
  footer: {
    columns: [
      {
        title: "Explore",
        links: [
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Learning Programs", href: "/programs" },
        ],
      },
      {
        title: "Admissions",
        links: [
          { label: "Admission", href: "/admission" },
          { label: "Contact Us", href: "/contact" },
        ],
      },
    ],
    copyright: "© 2026 PAME SCHOOL. All rights reserved.",
    legalLinks: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
    ],
  },

  // About page configuration
  about: {
    title: "About PAME Group of School",
    intro: DESCRIPTION,
    image: {
      src: "https://ik.imagekit.io/klassico/about-us.jpg",
      alt: "About PAME Group of School",
    },
    history:
      "PAME group of School is committed to providing quality education and preparing students for the future.",
    mission:
      "To provide high-quality education that develops knowledgeable, confident and responsible students.",
    vision:
      "To become a leading institution in technology-driven education.",
    values: [
      {
        title: "Excellence",
        description: "We encourage students to pursue excellence in learning.",
      },
      {
        title: "Innovation",
        description: "We embrace creativity and modern learning approaches.",
      },
      {
        title: "Integrity",
        description: "We promote honesty, responsibility and respect.",
      },
    ],
  },

  // Admission page configuration
  admission: {
    title: "Admission at PAME Group of School",
    intro:
      "Take the next step towards a brilliant future. Explore our admission process.",
    steps: [
      {
        title: "Create an Account",
        description:
          "Start your application through our school management platform.",
      },
      {
        title: "Complete Your Application",
        description:
          "Provide the required information and supporting documents.",
      },
      {
        title: "Application Review",
        description:
          "The school will review your submitted application.",
      },
    ],
    requirements: [
      "Completed admission application",
      "Previous academic records",
      "Required identification documents",
      "Recent passport photograph",
    ],
  },

  hero: {
    title: "Let's Create a Brilliant\nFuture with Our School",
    description: DESCRIPTION,
    image: {
      src: "https://ik.imagekit.io/klassico/hero.jpg",
      alt: "Students working together on computers",
    },
    images: [
      {
        src: "https://ik.imagekit.io/klassico/hero.jpg",
        alt: "Students working together on computers",
      },
      {
        src: "https://ik.imagekit.io/klassico/programs.jpg",
        alt: "Students learning together",
      },
      {
        src: "https://ik.imagekit.io/klassico/about-us.jpg",
        alt: "Life at PAME Group of School",
      },
      {
        src: "https://ik.imagekit.io/klassico/testimonials.jpg",
        alt: "Teaching in the classroom",
      },
    ],
    primaryCtaLabel: "Join with us",
    secondaryCta: { label: "Get to know more", href: "/about" },
  },

  partners: [
    { name: "Oracle", logo: "/logos/oracle.svg", width: 150, height: 32 },
    { name: "Cisco", logo: "/logos/cisco.svg", width: 100, height: 44 },
    { name: "Microsoft", logo: "/logos/microsoft.svg", width: 190, height: 40 },
    { name: "Visual Studio Code", logo: "/logos/vscode.svg", width: 48, height: 48 },
    { name: "C++", logo: "/logos/cpp.svg", width: 43, height: 48 },
    { name: "Python", logo: "/logos/python-logo.svg", width: 48, height: 48 },
    { name: "Science", logo: "/logos/atom.svg", width: 40, height: 48 },
    { name: "Mathematics", logo: "/logos/mathematics.svg", width: 44, height: 48 },
    { name: "English", logo: "/logos/english.svg", width: 44, height: 48 },
    { name: "Physics", logo: "/logos/physics.svg", width: 54, height: 48 },
  ],

  whyChooseUs: {
    tab: "Why us",
    title: "Choose a Quality School\nfor a Bright Future",
    description: DESCRIPTION,
    items: [
      {
        icon: "graduation-cap",
        title: "Students will be guided by the teacher to grow and develop",
        highlight: "guided",
        description:
          "The students can become graduates who are competent in the field of IT.",
        href: "/about",
        arrowPosition: "top",
      },
      {
        icon: "trophy",
        title: "Students are mentally equipped to have big dreams",
        highlight: "mentally",
        description: "The students are encouraged to build confidence and pursue ambitious dreams.",
        href: "",
        arrowPosition: "top",
      },
      {
        icon: "sparkles",
        title: "Students gain hands-on experience with modern technology",
        highlight: "hands-on",
        description:
          "Practical lessons help students build real IT skills they can use beyond the classroom.",
        href: "/programs",
        arrowPosition: "top",
      },
    ],
  },
};