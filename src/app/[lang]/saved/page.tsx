// Next.js
import type { Metadata } from "next";
import { notFound } from "next/navigation";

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

// 收藏夾與最近使用骨架
const SavedPage = async (props: PageProps<"/[lang]/saved">) => {
  const { lang } = await props.params;

  if (!isLocale(lang)) {
    notFound();
  }

  const dictionary = await getDictionary(lang);

  return (
    <main className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold">{dictionary.saved.title}</h1>
      <section className="border border-neutral-300 p-4">
        <h2 className="font-semibold">{dictionary.saved.favorites}</h2>
        <p className="mt-2 text-sm text-neutral-600">{dictionary.saved.empty}</p>
      </section>
      <section className="border border-neutral-300 p-4">
        <h2 className="font-semibold">{dictionary.saved.recent}</h2>
        <p className="mt-2 text-sm text-neutral-600">{dictionary.saved.empty}</p>
      </section>
    </main>
  );
};

export default SavedPage;
