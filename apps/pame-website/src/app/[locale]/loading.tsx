"use client";

import { useTranslations } from "next-intl";
import LoadingScreen from "@/components/ui/LoadingScreen";

/** Shown automatically by Next.js while a page is still being prepared. */
export default function Loading() {
  const t = useTranslations("Loading");

  return <LoadingScreen text={t("welcome")} />;
}