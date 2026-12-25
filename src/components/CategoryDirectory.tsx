"use client";

// React
import { useMemo, useState } from "react";

// Components
import CategoryNav from "@/components/CategoryNav";
import SectionHeading from "@/components/SectionHeading";

// Utils & Configs
import { copyText } from "@/lib/clipboard";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale, PresetKaomoji } from "@/types/kaomoji";

const COPIED_MS = 1600;

type CategoryDirectoryProps = {
  locale: Locale;
  dictionary: Dictionary;
  presets: PresetKaomoji[];
  onAddToTray: (text: string) => void;
  onCopied: (text: string) => void;
};

// 依關鍵字比對顏文字本身或分類名稱
const matchPresets = (
  presets: PresetKaomoji[],
  dictionary: Dictionary,
  query: string,
) => {
  const keyword = query.trim().toLowerCase();

  if (!keyword) {
    return [];
  }

  return presets.filter((preset) => {
    const categoryLabel = dictionary.categories[preset.category].toLowerCase();

    return (
      preset.text.toLowerCase().includes(keyword) ||
      preset.category.includes(keyword) ||
      categoryLabel.includes(keyword)
    );
  });
};

// 主牆下方的分類區：搜尋與長尾分類入口
const CategoryDirectory = (props: CategoryDirectoryProps) => {
  const [query, setQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const results = useMemo(
    () => matchPresets(props.presets, props.dictionary, query),
    [props.dictionary, props.presets, query],
  );
  const searching = query.trim().length > 0;

  // 更新搜尋關鍵字
  const handleQueryChange = (value: string) => {
    setQuery(value);
  };

  // 點搜尋結果：複製並加入托盤
  const handleResultClick = async (preset: PresetKaomoji) => {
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
      <SectionHeading
        title={props.dictionary.directory.title}
        hint={props.dictionary.directory.hint}
        helpLabel={props.dictionary.help.open}
      />
      <label className="mt-4 block">
        <span className="sr-only">{props.dictionary.directory.searchLabel}</span>
        <input
          type="search"
          value={query}
          onChange={(event) => handleQueryChange(event.target.value)}
          placeholder={props.dictionary.directory.searchPlaceholder}
          className="min-h-11 w-full border border-neutral-300 bg-white px-3 text-sm outline-none focus-visible:border-neutral-900"
        />
      </label>
      {searching ? (
        results.length === 0 ? (
          <p className="mt-4 text-sm text-neutral-600">
            {props.dictionary.directory.searchEmpty}
          </p>
        ) : (
          <ul className="mt-4 flex flex-wrap gap-3">
            {results.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleResultClick(item)}
                  className="inline-flex min-h-11 items-center border border-neutral-300 px-3"
                >
                  {copiedId === item.id ? props.dictionary.canvas.copied : item.text}
                </button>
              </li>
            ))}
          </ul>
        )
      ) : null}
      <div className="mt-4">
        <CategoryNav locale={props.locale} dictionary={props.dictionary} />
      </div>
    </section>
  );
};

export default CategoryDirectory;
