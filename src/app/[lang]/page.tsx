// Next.js
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

// Components
import AdSlot from "@/components/AdSlot";
import RemixCanvas from "@/components/RemixCanvas";

// Utils & Configs
import { getTemplatePresets, KAOMOJI_PARTS, PRESET_KAOMOJI } from "@/data";
import { getLocalizedPath, isLocale, KAOMOJI_CATEGORIES } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getPageMetadata } from "@/lib/seo";

const WALL_FILTERS = [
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
    <main className="flex flex-col gap-6">
      <RemixCanvas
        dictionary={dictionary}
        templates={templates}
        parts={KAOMOJI_PARTS}
        shufflePool={PRESET_KAOMOJI.map((preset) => preset.text)}
        defaultText={defaultCanvas}
      />

      <section className="border border-neutral-300 p-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-semibold">{dictionary.home.trayTitle}</h2>
          <button type="button" className="min-h-11 border border-neutral-400 px-3 text-sm">
            {dictionary.tray.clear}
          </button>
        </div>
        <p className="mt-2 text-sm text-neutral-600">{dictionary.home.trayHint}</p>
        <div className="mt-4 overflow-x-auto border border-dashed border-neutral-300 px-3 py-4 text-sm text-neutral-600">
          {dictionary.home.trayEmpty}
        </div>
      </section>

      <div className="my-4">
        <AdSlot label={dictionary.ads.label} />
      </div>

      <section className="border border-neutral-300 p-4">
        <h2 className="text-xl font-semibold">{dictionary.home.wallTitle}</h2>
        <p className="mt-2 text-sm text-neutral-600">{dictionary.home.wallHint}</p>
        <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
          {WALL_FILTERS.map((filter) => (
            <span
              key={filter}
              className="inline-flex min-h-11 shrink-0 items-center border border-neutral-300 px-3 text-sm"
            >
              {dictionary.categories[filter]}
            </span>
          ))}
        </div>
        <ul className="mt-4 flex flex-wrap gap-3">
          {PRESET_KAOMOJI.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-2 border border-neutral-300 px-3 py-2"
            >
              <span>{item.text}</span>
              <button type="button" className="min-h-11 min-w-11 border border-neutral-300">
                {dictionary.wall.add}
              </button>
              <button type="button" className="min-h-11 min-w-11 border border-neutral-300">
                {dictionary.wall.edit}
              </button>
            </li>
          ))}
        </ul>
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
