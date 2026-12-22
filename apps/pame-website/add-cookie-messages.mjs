import { readFileSync, writeFileSync } from "node:fs";

const cookies = {
  en: {
    title: "We value your privacy",
    message: "We use cookies to keep the site working and to understand how it is used. You can accept or reject non-essential cookies.",
    accept: "Accept",
    reject: "Reject",
  },
  fr: {
    title: "Nous respectons votre vie privée",
    message: "Nous utilisons des cookies pour assurer le bon fonctionnement du site et comprendre comment il est utilisé. Vous pouvez accepter ou refuser les cookies non essentiels.",
    accept: "Accepter",
    reject: "Refuser",
  },
};

for (const [locale, copy] of Object.entries(cookies)) {
  const path = `src/messages/${locale}.json`;
  const json = JSON.parse(readFileSync(path, "utf8").replace(/^\uFEFF/, ""));
  json.Cookies = copy;
  writeFileSync(path, JSON.stringify(json, null, 2) + "\n", "utf8");
  console.log(`Updated ${path}`);
}
