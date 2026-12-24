// Next.js
import type { Metadata } from "next";
import { notFound } from "next/navigation";

// Components
import HomeStudio from "@/components/HomeStudio";

// Utils & Configs
import { getTemplatePresets, KAOMOJI_PARTS, PRESET_KAOMOJI } from "@/data";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getPageMetadata } from "@/lib/seo";

// 首頁 SEO metadata
export const generateMetadata = async (
  props: PageProps<"/[lang]">,
): Promise<Metadata> => {
  const { lang } = await props.params;

  if (!isLocale(lang)) {
    notFound();
  }

  const dictionary = await getDictionary(lang);

  return getPageMetadata({
    locale: lang,
    title: dictionary.meta.homeTitle,
    description: dictionary.meta.homeDescription,
  });
};

// 主頁：混合工作台 + 隨手剪貼托盤 + 探索型打散主牆
const HomePage = async (props: PageProps<"/[lang]">) => {
  const { lang } = await props.params;

  if (!isLocale(lang)) {
    notFound();
  }

  const dictionary = await getDictionary(lang);
  const templates = getTemplatePresets();
  const defaultCanvas = templates[0]?.text ?? dictionary.home.canvasPlaceholder;

  return (
    <HomeStudio
      locale={lang}
      dictionary={dictionary}
      templates={templates}
      parts={KAOMOJI_PARTS}
      presets={PRESET_KAOMOJI}
      defaultText={defaultCanvas}
    />
  );
};

export default HomePage;
