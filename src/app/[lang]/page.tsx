// Next.js
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

// Components
import AdSlot from "@/components/AdSlot";

// Utils & Configs
import { getLocalizedPath, isLocale, KAOMOJI_CATEGORIES } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getPageMetadata } from "@/lib/seo";

const PART_TABS = ["frame", "eyes", "mouth", "arms", "decor"] as const;
const DIRECTORY_FILTERS = [
  "all",
  "cute",
  "happy",
  "sad",
  "angry",
  "cat",
  "couple",
  "shrug",
] as const;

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

// 雙層混合首頁骨架：拼貼工作台 + 分類速查列表
const HomePage = async (props: PageProps<"/[lang]">) => {
  const { lang } = await props.params;

  if (!isLocale(lang)) {
    notFound();
  }

  const dictionary = await getDictionary(lang);

  return (
    <main className="flex flex-col gap-6">
      <section className="border border-neutral-300 p-4">
        <h1 className="text-xl font-semibold">{dictionary.home.builderTitle}</h1>
        <p className="mt-2 text-sm text-neutral-600">{dictionary.home.builderHint}</p>
        <div className="mt-4 border border-neutral-300 p-4 text-center text-3xl">
          {dictionary.home.previewPlaceholder}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className="min-h-11 min-w-11 border border-neutral-400 px-3">
            {dictionary.builder.copy}
          </button>
          <button type="button" className="min-h-11 min-w-11 border border-neutral-400 px-3">
            {dictionary.builder.save}
          </button>
          <button type="button" className="min-h-11 min-w-11 border border-neutral-400 px-3">
            {dictionary.builder.shuffle}
          </button>
          <button type="button" className="min-h-11 min-w-11 border border-neutral-400 px-3">
            {dictionary.builder.share}
          </button>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {PART_TABS.map((tab) => (
            <span
              key={tab}
              className="inline-flex min-h-11 min-w-11 items-center border border-neutral-300 px-3 text-sm"
            >
              {dictionary.builder.tabs[tab]}
            </span>
          ))}
        </div>
      </section>

      <AdSlot label={dictionary.ads.label} />

      <section className="border border-neutral-300 p-4">
        <h2 className="text-xl font-semibold">{dictionary.home.directoryTitle}</h2>
        <p className="mt-2 text-sm text-neutral-600">{dictionary.home.directoryHint}</p>
        <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
          {DIRECTORY_FILTERS.map((filter) => (
            <span
              key={filter}
              className="inline-flex min-h-11 shrink-0 items-center border border-neutral-300 px-3 text-sm"
            >
              {dictionary.categories[filter]}
            </span>
          ))}
        </div>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {KAOMOJI_CATEGORIES.map((category) => (
            <li key={category}>
              <Link
                href={getLocalizedPath(lang, `/kaomoji/${category}`)}
                className="block border border-neutral-300 px-3 py-3 underline"
              >
                {dictionary.categories[category]}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
};

export default HomePage;
