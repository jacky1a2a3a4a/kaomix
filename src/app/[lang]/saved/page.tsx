// Next.js
import type { Metadata } from "next";
import { notFound } from "next/navigation";

// Components
import SavedLibrary from "@/components/SavedLibrary";

// Utils & Configs
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getPageMetadata } from "@/lib/seo";

// 收藏頁 SEO metadata
export const generateMetadata = async (
  props: PageProps<"/[lang]/saved">,
): Promise<Metadata> => {
  const { lang } = await props.params;

  if (!isLocale(lang)) {
    notFound();
  }

  const dictionary = await getDictionary(lang);

  return getPageMetadata({
    locale: lang,
    path: "/saved",
    title: dictionary.meta.savedTitle,
    description: dictionary.meta.savedDescription,
  });
};

// 收藏夾與最近使用
const SavedPage = async (props: PageProps<"/[lang]/saved">) => {
  const { lang } = await props.params;

  if (!isLocale(lang)) {
    notFound();
  }

  const dictionary = await getDictionary(lang);

  return <SavedLibrary locale={lang} dictionary={dictionary} />;
};

export default SavedPage;
