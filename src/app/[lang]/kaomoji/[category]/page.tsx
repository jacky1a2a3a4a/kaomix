// Next.js
import type { Metadata } from "next";
import { notFound } from "next/navigation";

// Utils & Configs
import {
  isLocale,
  isPresetCategory,
  KAOMOJI_CATEGORIES,
  LOCALES,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getPageMetadata, interpolate } from "@/lib/seo";

// 預先產生全語系與全分類靜態頁
export const generateStaticParams = () =>
  LOCALES.flatMap((lang) =>
    KAOMOJI_CATEGORIES.map((category) => ({ lang, category })),
  );

export const dynamicParams = false;

// 分類專頁 SEO metadata
export const generateMetadata = async (
  props: PageProps<"/[lang]/kaomoji/[category]">,
): Promise<Metadata> => {
  const { lang, category } = await props.params;

  if (!isLocale(lang) || !isPresetCategory(category)) {
    notFound();
  }

  const dictionary = await getDictionary(lang);
  const categoryLabel = dictionary.categories[category];

  return getPageMetadata({
    locale: lang,
    path: `/kaomoji/${category}`,
    title: interpolate(dictionary.meta.categoryTitle, { category: categoryLabel }),
    description: interpolate(dictionary.meta.categoryDescription, {
      category: categoryLabel,
    }),
  });
};

// 長尾 SEO 分類專頁骨架
const CategoryPage = async (props: PageProps<"/[lang]/kaomoji/[category]">) => {
  const { lang, category } = await props.params;

  if (!isLocale(lang) || !isPresetCategory(category)) {
    notFound();
  }

  const dictionary = await getDictionary(lang);
  const categoryLabel = dictionary.categories[category];

  return (
    <main className="border border-neutral-300 p-4">
      <h1 className="text-xl font-semibold">
        {interpolate(dictionary.categoryPage.title, { category: categoryLabel })}
      </h1>
      <p className="mt-2 text-sm text-neutral-600">{dictionary.categoryPage.hint}</p>
    </main>
  );
};

export default CategoryPage;
