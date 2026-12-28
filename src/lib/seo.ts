// Next.js
import type { Metadata } from "next";

// Utils & Configs
import {
  getAbsoluteUrl,
  HREFLANG_BY_LOCALE,
  LOCALES,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_PATH,
  OG_IMAGE_WIDTH,
  OG_LOCALE_BY_LOCALE,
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

const OG_IMAGE = {
  url: OG_IMAGE_PATH,
  width: OG_IMAGE_WIDTH,
  height: OG_IMAGE_HEIGHT,
  alt: "KaoMix",
  type: "image/png",
} as const;

// 組出單頁 SEO metadata（含 canonical、hreflang 與社群預覽）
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
  openGraph: {
    type: "website",
    siteName: "KaoMix",
    locale: OG_LOCALE_BY_LOCALE[locale],
    url: getAbsoluteUrl(locale, path),
    title,
    description,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [OG_IMAGE_PATH],
  },
});

// 將字典中的 {category} 占位符替換成實際分類名稱
export const interpolate = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
