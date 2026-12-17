"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import type { Locale } from "@/i18n";
import { useApp } from "@/providers/app-provider";

/** Saves the requested language, then opens the home page in it. */
export function LocaleRedirect({ locale }: { locale: Locale }) {
  const { setLocale } = useApp();
  const router = useRouter();

  useEffect(() => {
    setLocale(locale);
    router.replace("/");
  }, [locale, setLocale, router]);

  return null;
}
