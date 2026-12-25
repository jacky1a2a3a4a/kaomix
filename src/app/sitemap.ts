// Next.js
import type { MetadataRoute } from "next";

// Utils & Configs
import {
  getAbsoluteUrl,
  KAOMOJI_CATEGORIES,
  LOCALES,
} from "@/i18n/config";
import { getLanguageAlternates } from "@/lib/seo";

const STATIC_PATHS = ["", "/kaomoji", "/about"] as const;

// 產生單一網址的 sitemap 項目
const createSitemapEntry = (
  path: string,
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
  priority: number,
): MetadataRoute.Sitemap[number][] =>
  LOCALES.map((locale) => ({
    url: getAbsoluteUrl(locale, path),
    lastModified: new Date(),
    changeFrequency,
    priority,
    alternates: {
      languages: getLanguageAlternates(path),
    },
  }));

// 自動產生全語系與全分類 Sitemap
const sitemap = (): MetadataRoute.Sitemap => [
  ...STATIC_PATHS.flatMap((path) =>
    createSitemapEntry(
      path,
      path === "" ? "daily" : "monthly",
      path === "" ? 1 : path === "/kaomoji" ? 0.9 : 0.6,
    ),
  ),
  ...KAOMOJI_CATEGORIES.flatMap((category) =>
    createSitemapEntry(`/kaomoji/${category}`, "weekly", 0.8),
  ),
];

export default sitemap;
