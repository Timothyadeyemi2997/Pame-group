import { readFileSync, writeFileSync } from "node:fs";

const data = {
  en: {
    learningProgram: "Learning Program",
    copyright: "© 2026 PAME SCHOOL. All rights reserved.",
    Pages: {
      about: {
        metaTitle: "About Us",
        title: "About PAME Group of School",
        intro: "PAME school is a school that is committed to providing high quality education and implementing IT-based curriculum.",
        storyHeading: "Our story",
        history: "PAME group of School is committed to providing quality education and preparing students for the future.",
        missionHeading: "Our mission",
        mission: "To provide high-quality education that develops knowledgeable, confident and responsible students.",
        visionHeading: "Our vision",
        vision: "To become a leading institution in technology-driven education.",
        valuesHeading: "Our values",
        values: [
          { title: "Excellence", description: "We encourage students to pursue excellence in learning." },
          { title: "Innovation", description: "We embrace creativity and modern learning approaches." },
          { title: "Integrity", description: "We promote honesty, responsibility and respect." },
        ],
      },
      admission: {
        metaTitle: "Admission",
        title: "Admission at PAME Group of School",
        intro: "Take the next step towards a brilliant future. Explore our admission process.",
        stepsHeading: "How to apply",
        steps: [
          { title: "Create an Account", description: "Start your application through our school management platform." },
          { title: "Complete Your Application", description: "Provide the required information and supporting documents." },
          { title: "Application Review", description: "The school will review your submitted application." },
        ],
        requirementsHeading: "Requirements",
        requirements: ["Completed admission application", "Previous academic records", "Required identification documents", "Recent passport photograph"],
        apply: "Apply for Admission",
        login: "Already have an account? Login",
      },
      contact: {
        title: "Contact Us",
        intro: "We would love to hear from you. Reach {name} using the details below.",
        address: "Address",
        email: "Email",
        phone: "Phone",
        apply: "Apply for Admission",
        sendEmail: "Send us an email",
      },
    },
  },
  fr: {
    learningProgram: "Programmes d’apprentissage",
    copyright: "© 2026 PAME SCHOOL. Tous droits réservés.",
    Pages: {
      about: {
        metaTitle: "À propos",
        title: "À propos de PAME Group of School",
        intro: "PAME est une école qui s’engage à offrir une éducation de haute qualité et à mettre en œuvre un programme axé sur les technologies de l’information.",
        storyHeading: "Notre histoire",
        history: "PAME Group of School s’engage à offrir une éducation de qualité et à préparer les élèves à l’avenir.",
        missionHeading: "Notre mission",
        mission: "Offrir une éducation de haute qualité qui forme des élèves instruits, confiants et responsables.",
        visionHeading: "Notre vision",
        vision: "Devenir un établissement de référence dans l’enseignement axé sur la technologie.",
        valuesHeading: "Nos valeurs",
        values: [
          { title: "Excellence", description: "Nous encourageons les élèves à viser l’excellence dans leurs études." },
          { title: "Innovation", description: "Nous misons sur la créativité et les méthodes d’apprentissage modernes." },
          { title: "Intégrité", description: "Nous cultivons l’honnêteté, la responsabilité et le respect." },
        ],
      },
      admission: {
        metaTitle: "Admission",
        title: "Admission à PAME Group of School",
        intro: "Faites le prochain pas vers un avenir brillant. Découvrez notre processus d’admission.",
        stepsHeading: "Comment postuler",
        steps: [
          { title: "Créez un compte", description: "Commencez votre demande sur notre plateforme de gestion scolaire." },
          { title: "Remplissez votre demande", description: "Fournissez les informations et les justificatifs requis." },
          { title: "Examen de la demande", description: "L’école examinera la demande que vous avez envoyée." },
        ],
        requirementsHeading: "Pièces à fournir",
        requirements: ["Formulaire de demande d’admission rempli", "Dossiers scolaires antérieurs", "Pièces d’identité requises", "Photo d’identité récente"],
        apply: "Faire une demande d’admission",
        login: "Vous avez déjà un compte ? Connectez-vous",
      },
      contact: {
        title: "Nous contacter",
        intro: "Nous serions ravis d’avoir de vos nouvelles. Contactez {name} aux coordonnées ci-dessous.",
        address: "Adresse",
        email: "E-mail",
        phone: "Téléphone",
        apply: "Faire une demande d’admission",
        sendEmail: "Envoyez-nous un e-mail",
      },
    },
  },
};

for (const [locale, { learningProgram, copyright, Pages }] of Object.entries(data)) {
  const path = `src/messages/${locale}.json`;
  const json = JSON.parse(readFileSync(path, "utf8").replace(/^\uFEFF/, ""));
  json.Common.navigation["Learning Program"] ??= learningProgram;
  json.Common.footer.copyright ??= copyright;
  json.Pages = Pages;
  writeFileSync(path, JSON.stringify(json, null, 2) + "\n", "utf8");
  console.log(`Updated ${path}`);
}