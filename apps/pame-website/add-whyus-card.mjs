import { readFileSync, writeFileSync } from "node:fs";

const third = {
  en: {
    title: "Students gain hands-on experience with modern technology",
    highlight: "hands-on",
    description: "Practical lessons help students build real IT skills they can use beyond the classroom.",
  },
  fr: {
    title: "Les élèves acquièrent une expérience pratique avec les technologies modernes",
    highlight: "pratique",
    description: "Des cours pratiques aident les élèves à développer de vraies compétences informatiques utiles au-delà de la classe.",
  },
};

for (const [locale, item] of Object.entries(third)) {
  const path = `src/messages/${locale}.json`;
  const json = JSON.parse(readFileSync(path, "utf8").replace(/^\uFEFF/, ""));
  const items = json.Home.whyChooseUs.items;
  if (items.length < 3) items.push(item);
  writeFileSync(path, JSON.stringify(json, null, 2) + "\n", "utf8");
  console.log(`Updated ${path} (${items.length} items)`);
}
