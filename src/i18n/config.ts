import type { CategoryGroupId, Locale, PresetCategory } from "@/types/kaomoji";

export const SITE_URL = "https://kaopop.app";

export const LOCALES = ["en", "zh-tw", "ja", "es"] as const satisfies readonly Locale[];

export const DEFAULT_LOCALE: Locale = "en";

export const KAOMOJI_CATEGORY_GROUPS = [
  {
    id: "mood",
    categories: ["happy", "sad", "angry", "love", "shrug", "shy", "surprised", "sleepy"],
  },
  {
    id: "character",
    categories: ["cat", "animal"],
  },
  {
    id: "style",
    categories: ["cute", "jirai", "ryousan", "coquette"],
  },
  {
    id: "usage",
    categories: ["couple", "festival", "frame", "hug"],
  },
] as const satisfies readonly {
  id: CategoryGroupId;
  categories: readonly PresetCategory[];
}[];

export const KAOMOJI_CATEGORIES: readonly PresetCategory[] =
  KAOMOJI_CATEGORY_GROUPS.flatMap((group) => [...group.categories]);

// hreflang 與 html lang 對照
export const HREFLANG_BY_LOCALE: Record<Locale, string> = {
  en: "en",
  "zh-tw": "zh-Hant-TW",
  ja: "ja",
  es: "es",
};

// 判斷是否為支援語系
export const isLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value);

// 判斷是否為 SEO 分類
export const isPresetCategory = (value: string): value is PresetCategory =>
  (KAOMOJI_CATEGORIES as readonly string[]).includes(value);

// 組出含語系前綴的路徑
export const getLocalizedPath = (locale: Locale, path = "") => {
  const normalizedPath = path === "/" ? "" : path;
  return `/${locale}${normalizedPath}`;
};

// 組出完整網址
export const getAbsoluteUrl = (locale: Locale, path = "") =>
  `${SITE_URL}${getLocalizedPath(locale, path)}`;
