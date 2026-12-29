import type { CategoryGroupId, Locale, PresetCategory } from "@/types/kaomoji";

export const SITE_URL = "https://kaomix.com";

export const LOCALES = ["en", "zh-tw", "ja", "ko", "es"] as const satisfies readonly Locale[];

export const DEFAULT_LOCALE: Locale = "en";

export const OG_IMAGE_PATH = "/kaopop-og.png";
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

// Open Graph locale 對照
export const OG_LOCALE_BY_LOCALE: Record<Locale, string> = {
  en: "en_US",
  "zh-tw": "zh_TW",
  ja: "ja_JP",
  ko: "ko_KR",
  es: "es_ES",
};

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
  ko: "ko",
  es: "es",
};

// 判斷是否為支援語系
export const isLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value);

// 把單一語系標籤對到支援語系
const matchLocaleTag = (tag: string): Locale | null => {
  const normalized = tag.trim().toLowerCase();

  if (!normalized) {
    return null;
  }

  if (isLocale(normalized)) {
    return normalized;
  }

  if (normalized === "zh" || normalized.startsWith("zh-")) {
    return "zh-tw";
  }

  const primary = normalized.split("-")[0] ?? "";

  if (primary === "ja" || primary === "ko" || primary === "es" || primary === "en") {
    return primary;
  }

  return null;
};

// 依 Accept-Language 選出最接近的支援語系
export const getLocaleFromAcceptLanguage = (header: string | null): Locale => {
  if (!header) {
    return DEFAULT_LOCALE;
  }

  const rankedTags = header
    .split(",")
    .map((part) => {
      const [rawTag, ...params] = part.trim().split(";");
      const qualityParam = params.find((param) => param.trim().startsWith("q="));
      const quality = qualityParam ? Number(qualityParam.trim().slice(2)) : 1;

      return {
        tag: rawTag?.trim() ?? "",
        quality: Number.isFinite(quality) ? quality : 0,
      };
    })
    .filter((item) => item.tag && item.quality > 0)
    .sort((left, right) => right.quality - left.quality);

  for (const item of rankedTags) {
    const matched = matchLocaleTag(item.tag);

    if (matched) {
      return matched;
    }
  }

  return DEFAULT_LOCALE;
};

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
