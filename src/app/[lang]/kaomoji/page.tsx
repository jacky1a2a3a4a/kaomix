// Next.js
import type { Metadata } from "next";
import { notFound } from "next/navigation";

// Components
import CategoryLibrary from "@/components/CategoryLibrary";

// Utils & Configs
import { PRESET_KAOMOJI } from "@/data";
import { isLocale, LOCALES } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getPageMetadata } from "@/lib/seo";

// 預先產生全語系圖鑑總覽頁
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export const dynamicParams = false;

// 圖鑑總覽 SEO metadata
export const generateMetadata = async (
  props: PageProps<"/[lang]/kaomoji">,
): Promise<Metadata> => {
  const { lang } = await props.params;

  if (!isLocale(lang)) {
    notFound();
  }

  const dictionary = await getDictionary(lang);

  return getPageMetadata({
    locale: lang,
    path: "/kaomoji",
    title: dictionary.meta.directoryTitle,
    description: dictionary.meta.directoryDescription,
  });
};

// 圖鑑總覽：收藏、最近使用與完整分類入口
const DirectoryPage = async (props: PageProps<"/[lang]/kaomoji">) => {
  const { lang } = await props.params;

  if (!isLocale(lang)) {
    notFound();
  }

  const dictionary = await getDictionary(lang);

  return (
    <CategoryLibrary
      locale={lang}
      dictionary={dictionary}
      presets={PRESET_KAOMOJI}
      allPresets={PRESET_KAOMOJI}
    />
  );
};

export default DirectoryPage;
