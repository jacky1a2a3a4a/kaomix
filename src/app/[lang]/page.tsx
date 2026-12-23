// Next.js
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

// Components
import AdSlot from "@/components/AdSlot";

// Utils & Configs
import { getPartsByCategory, getTemplatePresets, PRESET_KAOMOJI } from "@/data";
import { getLocalizedPath, isLocale, KAOMOJI_CATEGORIES } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getPageMetadata } from "@/lib/seo";

const PART_TABS = ["frame", "eyes", "mouth", "arms", "decor"] as const;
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

// 主頁骨架：混合工作台 + 隨手剪貼托盤 + 探索型打散主牆
const HomePage = async (props: PageProps<"/[lang]">) => {
  const { lang } = await props.params;

  if (!isLocale(lang)) {
    notFound();
  }

  const dictionary = await getDictionary(lang);
  const templates = getTemplatePresets();
  const defaultCanvas = templates[0]?.text ?? dictionary.home.canvasPlaceholder;

  return (
    <main className="flex flex-col gap-6 pb-24">
      <section className="sticky top-0 z-10 max-h-[70vh] overflow-y-auto border border-neutral-300 bg-white p-4">
        <h1 className="text-xl font-semibold">{dictionary.home.canvasTitle}</h1>
        <p className="mt-2 text-sm text-neutral-600">{dictionary.home.canvasHint}</p>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
          {templates.map((template) => (
            <button
              key={template.id}
              type="button"
              className="inline-flex min-h-11 shrink-0 items-center border border-neutral-300 px-3 text-sm"
            >
              {template.text}
            </button>
          ))}
        </div>

        <div className="mt-4 border border-neutral-300 p-4 text-center text-3xl">
          {defaultCanvas}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className="min-h-11 min-w-11 border border-neutral-400 px-3">
            {dictionary.canvas.copy}
          </button>
          <button type="button" className="min-h-11 min-w-11 border border-neutral-400 px-3">
            {dictionary.canvas.save}
          </button>
          <button type="button" className="min-h-11 min-w-11 border border-neutral-400 px-3">
            {dictionary.canvas.shuffle}
          </button>
          <button type="button" className="min-h-11 min-w-11 border border-neutral-400 px-3">
            {dictionary.canvas.share}
          </button>
          <button type="button" className="min-h-11 min-w-11 border border-neutral-400 px-3">
            {dictionary.canvas.clear}
          </button>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className="min-h-11 min-w-11 border border-neutral-400 px-3">
            {dictionary.canvas.cursorLeft}
          </button>
          <button type="button" className="min-h-11 min-w-11 border border-neutral-400 px-3">
            {dictionary.canvas.cursorRight}
          </button>
          <button type="button" className="min-h-11 min-w-11 border border-neutral-400 px-3">
            {dictionary.canvas.backspace}
          </button>
          <button type="button" className="min-h-11 min-w-11 border border-neutral-400 px-3">
            {dictionary.canvas.undo}
          </button>
          <button type="button" className="min-h-11 border border-neutral-900 bg-neutral-900 px-3 text-white">
            {dictionary.canvas.insertSingle}
          </button>
          <button type="button" className="min-h-11 border border-neutral-400 px-3">
            {dictionary.canvas.insertSymmetric}
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {PART_TABS.map((tab) => (
            <span
              key={tab}
              className="inline-flex min-h-11 min-w-11 items-center border border-neutral-300 px-3 text-sm"
            >
              {dictionary.canvas.tabs[tab]}
            </span>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {getPartsByCategory("frame").slice(0, 8).map((part) => (
            <span
              key={part.id}
              className="inline-flex min-h-11 min-w-11 items-center border border-neutral-300 px-3 text-sm"
            >
              {part.wrap ? `${part.wrap.left} ${part.wrap.right}` : part.value}
              {part.safe ? null : " ·"}
            </span>
          ))}
        </div>
      </section>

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

      <div className="fixed inset-x-0 bottom-0 border-t border-neutral-300 bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <AdSlot label={dictionary.ads.anchor} />
      </div>
    </main>
  );
};

export default HomePage;
