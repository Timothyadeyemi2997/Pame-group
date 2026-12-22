import { getTranslations } from "next-intl/server";
import CookieBanner from "./CookieBanner";

/** Server wrapper: pulls the translated text and hands it to the client banner. */
export default async function CookieConsent() {
  const t = await getTranslations("Cookies");

  return (
    <CookieBanner
      title={t("title")}
      message={t("message")}
      acceptLabel={t("accept")}
      rejectLabel={t("reject")}
    />
  );
}