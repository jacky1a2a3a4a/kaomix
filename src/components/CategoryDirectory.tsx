"use client";

// React
import { useMemo, useState, type ReactNode } from "react";

// Components
import CategoryNav from "@/components/CategoryNav";
import CopiedMark from "@/components/CopiedMark";
import SectionHeading from "@/components/SectionHeading";

// Icons
import { MdClose, MdSearch } from "react-icons/md";

// Hooks
import { useCopiedFeedback } from "@/hooks/use-copied-feedback";

// Utils & Configs
import { copyText } from "@/lib/clipboard";
import { matchPresets } from "@/lib/search-kaomoji";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale, PresetCategory, PresetKaomoji } from "@/types/kaomoji";

type CategoryDirectoryProps = {
  locale: Locale;
  dictionary: Dictionary;
  presets: PresetKaomoji[];
  current?: PresetCategory | "all";
  query?: string;
  showResults?: boolean;
  onQueryChange?: (query: string) => void;
  onAddToTray?: (text: string) => void;
  onCopied?: (text: string) => void;
  children?: ReactNode;
};

// 圖鑑區塊：搜尋、分類標籤，以及可選的卡片列表
const CategoryDirectory = (props: CategoryDirectoryProps) => {
  const [internalQuery, setInternalQuery] = useState("");
  const copied = useCopiedFeedback<string>();
  const query = props.query ?? internalQuery;
  const showResults = props.showResults ?? true;
  const results = useMemo(
    () => matchPresets(props.presets, props.dictionary, query),
    [props.dictionary, props.presets, query],
  );
  const searching = query.trim().length > 0;

  // 更新搜尋關鍵字
  const handleQueryChange = (value: string) => {
    if (props.query === undefined) {
      setInternalQuery(value);
    }

    props.onQueryChange?.(value);
  };

  // 清空搜尋欄
  const handleClearQuery = () => {
    handleQueryChange("");
  };

  // 點搜尋結果：複製並加入托盤
  const handleResultClick = async (preset: PresetKaomoji) => {
    props.onAddToTray?.(preset.text);
    const ok = await copyText(preset.text);

    if (!ok) {
      return;
    }

    props.onCopied?.(preset.text);
    copied.flash(preset.id);
  };

  return (
    <section className="border border-neutral-300 p-4">
      <SectionHeading
        title={props.dictionary.directory.title}
        hint={props.dictionary.directory.hint}
        helpLabel={props.dictionary.help.open}
      />
      <label className="relative mt-4 block w-full md:max-w-lg">
        <span className="sr-only">{props.dictionary.directory.searchLabel}</span>
        <MdSearch
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-500"
        />
        <input
          type="search"
          value={query}
          onChange={(event) => handleQueryChange(event.target.value)}
          placeholder={props.dictionary.directory.searchPlaceholder}
          className="kaopop-search-input min-h-11 w-full border border-neutral-300 bg-white py-2 pl-10 pr-10 text-sm outline-none focus-visible:border-neutral-900"
        />
        {query ? (
          <button
            type="button"
            onClick={handleClearQuery}
            aria-label={props.dictionary.directory.searchClear}
            className="absolute right-1 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center text-neutral-500"
          >
            <MdClose aria-hidden="true" className="h-5 w-5" />
          </button>
        ) : null}
      </label>
      <div className="mt-4">
        <CategoryNav
          locale={props.locale}
          dictionary={props.dictionary}
          current={props.current}
        />
      </div>
      {props.children}
      {showResults && searching ? (
        results.length === 0 ? (
          <p className="mt-4 text-sm text-neutral-600">
            {props.dictionary.directory.searchEmpty}
          </p>
        ) : (
          <ul className="mt-4 flex flex-wrap gap-3">
            {results.map((item) => {
              const copiedActive = copied.isActive(item.id);

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleResultClick(item)}
                    className={`relative inline-flex min-h-11 items-center overflow-hidden border px-3 ${
                      copiedActive
                        ? "border-neutral-900 bg-neutral-900 text-white"
                        : "border-neutral-300"
                    }`}
                  >
                    <span className={copiedActive ? "invisible" : undefined}>
                      {item.text}
                    </span>
                    <CopiedMark
                      overlay
                      show={copiedActive}
                      label={props.dictionary.home.wallCopied}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        )
      ) : null}
    </section>
  );
};

export default CategoryDirectory;
