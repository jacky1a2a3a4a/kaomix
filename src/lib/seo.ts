// Next.js
import type { Metadata } from "next";

// Utils & Configs
import {
  getAbsoluteUrl,
  HREFLANG_BY_LOCALE,
  LOCALES,
} from "@/i18n/config";

// Types
import type { Locale } from "@/types/kaomoji";

// 產生各語系 hreflang 對照
export const getLanguageAlternates = (path = "") => {
  const languages: Record<string, string> = {
    "x-default": getAbsoluteUrl("en", path),
  };

  for (const locale of LOCALES) {
    languages[HREFLANG_BY_LOCALE[locale]] = getAbsoluteUrl(locale, path);
  }

  return languages;
};

// 組出單頁 SEO metadata（含 canonical 與 hreflang）
export const getPageMetadata = ({
  locale,
  path = "",
  title,
  description,
}: {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
}): Metadata => ({
  title,
  description,
  alternates: {
    canonical: getAbsoluteUrl(locale, path),
    languages: getLanguageAlternates(path),
  },
});

// 將字典中的 {category} 占位符替換成實際分類名稱
export const interpolate = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
