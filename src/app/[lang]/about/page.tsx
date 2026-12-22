// Next.js
import type { Metadata } from "next";
import { notFound } from "next/navigation";

// Utils & Configs
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getPageMetadata } from "@/lib/seo";

// 關於頁 SEO metadata
export const generateMetadata = async (
  props: PageProps<"/[lang]/about">,
): Promise<Metadata> => {
  const { lang } = await props.params;

  if (!isLocale(lang)) {
    notFound();
  }

  const dictionary = await getDictionary(lang);

  return getPageMetadata({
    locale: lang,
    path: "/about",
    title: dictionary.meta.aboutTitle,
    description: dictionary.meta.aboutDescription,
  });
};

// 關於本站、跨平台字元說明與隱私權政策骨架
const AboutPage = async (props: PageProps<"/[lang]/about">) => {
  const { lang } = await props.params;

  if (!isLocale(lang)) {
    notFound();
  }

  const dictionary = await getDictionary(lang);

  return (
    <main className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold">{dictionary.about.title}</h1>
      <p>{dictionary.about.intro}</p>
      <section className="border border-neutral-300 p-4">
        <h2 className="font-semibold">{dictionary.about.compatTitle}</h2>
        <p className="mt-2 text-sm text-neutral-700">{dictionary.about.compatBody}</p>
      </section>
      <section className="border border-neutral-300 p-4">
        <h2 className="font-semibold">{dictionary.about.privacyTitle}</h2>
        <p className="mt-2 text-sm text-neutral-700">{dictionary.about.privacyBody}</p>
      </section>
    </main>
  );
};

export default AboutPage;
