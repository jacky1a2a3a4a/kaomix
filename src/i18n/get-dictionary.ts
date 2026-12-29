// Utils & Configs
import en from "@/i18n/dictionaries/en.json";
import { isLocale } from "@/i18n/config";

// Types
import type { Locale } from "@/types/kaomoji";

export type Dictionary = typeof en;

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("@/i18n/dictionaries/en.json").then((module) => module.default),
  "zh-tw": () =>
    import("@/i18n/dictionaries/zh-tw.json").then((module) => module.default),
  ja: () => import("@/i18n/dictionaries/ja.json").then((module) => module.default),
  ko: () => import("@/i18n/dictionaries/ko.json").then((module) => module.default),
  es: () => import("@/i18n/dictionaries/es.json").then((module) => module.default),
};

// 依語系載入對應字典
export const getDictionary = async (locale: Locale) => dictionaries[locale]();

// 將語系字串收斂成支援的 Locale
export const hasLocale = isLocale;
