"use client";

// React
import { useState, type ReactNode } from "react";

// Components
import CategoryNav, { type CategoryNavCurrent } from "@/components/CategoryNav";
import SectionHeading from "@/components/SectionHeading";

// Icons
import { MdClose, MdSearch } from "react-icons/md";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/types/kaomoji";

type CategoryDirectoryProps = {
  locale: Locale;
  dictionary: Dictionary;
  current?: CategoryNavCurrent;
  query?: string;
  navMode?: "link" | "filter";
  onQueryChange?: (query: string) => void;
  onCategoryChange?: (category: CategoryNavCurrent) => void;
  children?: ReactNode;
};

// 圖鑑區塊：搜尋、分類標籤，以及下方結果
const CategoryDirectory = (props: CategoryDirectoryProps) => {
  const [internalQuery, setInternalQuery] = useState("");
  const query = props.query ?? internalQuery;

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
          mode={props.navMode}
          onSelect={props.onCategoryChange}
        />
      </div>
      {props.children}
    </section>
  );
};

export default CategoryDirectory;
