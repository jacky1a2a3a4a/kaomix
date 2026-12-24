"use client";

// React
import { useMemo, useState } from "react";

// Next.js
import Link from "next/link";

// Utils & Configs
import { copyText } from "@/lib/clipboard";
import { getLocalizedPath, KAOMOJI_CATEGORIES } from "@/i18n/config";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale, PresetKaomoji } from "@/types/kaomoji";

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

const CUTE_CATEGORIES = new Set(["happy", "love", "couple", "cat"]);
const COPIED_MS = 1600;

type WallFilter = (typeof WALL_FILTERS)[number];

type DiscoveryWallProps = {
  locale: Locale;
  dictionary: Dictionary;
  presets: PresetKaomoji[];
  onAddToTray: (text: string) => void;
  onCopied: (text: string) => void;
};

// 依篩選條件取出主牆項目
const filterPresets = (presets: PresetKaomoji[], filter: WallFilter) => {
  if (filter === "all") {
    return presets;
  }

  if (filter === "cute") {
    return presets.filter((preset) => CUTE_CATEGORIES.has(preset.category));
  }

  return presets.filter((preset) => preset.category === filter);
};

// 探索型打散主牆：點卡片即複製並加入托盤
const DiscoveryWall = (props: DiscoveryWallProps) => {
  const [filter, setFilter] = useState<WallFilter>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const visiblePresets = useMemo(
    () => filterPresets(props.presets, filter),
    [filter, props.presets],
  );

  // 點擊卡片：複製並加入托盤，不改動目前畫布
  const handleCardClick = async (preset: PresetKaomoji) => {
    props.onAddToTray(preset.text);
    const ok = await copyText(preset.text);

    if (!ok) {
      return;
    }

    props.onCopied(preset.text);
    setCopiedId(preset.id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === preset.id ? null : current));
    }, COPIED_MS);
  };

  return (
    <section className="border border-neutral-300 p-4">
      <h2 className="text-xl font-semibold">{props.dictionary.home.wallTitle}</h2>
      <p className="mt-2 text-sm text-neutral-600">{props.dictionary.home.wallHint}</p>
      <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
        {WALL_FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={`inline-flex min-h-11 shrink-0 items-center border px-3 text-sm ${
              filter === item
                ? "border-neutral-900 bg-neutral-900 text-white"
                : "border-neutral-300"
            }`}
          >
            {props.dictionary.categories[item]}
          </button>
        ))}
      </div>
      <ul className="mt-4 flex flex-wrap gap-3">
        {visiblePresets.map((item) => (
          <li
            key={item.id}
            className="flex items-center gap-2 border border-neutral-300 px-3 py-2"
          >
            <button
              type="button"
              onClick={() => handleCardClick(item)}
              className="min-h-11 px-1 text-left"
            >
              {copiedId === item.id ? props.dictionary.canvas.copied : item.text}
            </button>
          </li>
        ))}
      </ul>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {KAOMOJI_CATEGORIES.map((category) => (
          <li key={category}>
            <Link
              href={getLocalizedPath(props.locale, `/kaomoji/${category}`)}
              className="block border border-neutral-300 px-3 py-3 underline"
            >
              {props.dictionary.categories[category]}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default DiscoveryWall;
