"use client";

// React
import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";

// Components
import CategoryDirectory from "@/components/CategoryDirectory";
import type { CategoryNavCurrent } from "@/components/CategoryNav";
import PresetCardGrid from "@/components/PresetCardGrid";

// Hooks
import { useCopiedFeedback } from "@/hooks/use-copied-feedback";

// Utils & Configs
import { copyText } from "@/lib/clipboard";
import { matchPresets } from "@/lib/search-kaomoji";
import { interpolate } from "@/lib/seo";
import { getSimilarPresets } from "@/lib/similar-kaomoji";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale, PresetKaomoji } from "@/types/kaomoji";

type HomeDirectoryProps = {
  locale: Locale;
  dictionary: Dictionary;
  presets: PresetKaomoji[];
  onAddToTray: (text: string) => void;
  onCopied: (text: string) => void;
  onItemPointerDown?: (text: string, event: PointerEvent<HTMLButtonElement>) => void;
  consumeDragClick?: () => boolean;
};

// 首頁圖鑑：頁內篩選、搜尋、相似與拖曳組合
const HomeDirectory = (props: HomeDirectoryProps) => {
  const similarBarRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryNavCurrent>("all");
  const [similarSource, setSimilarSource] = useState<PresetKaomoji | null>(null);
  const copied = useCopiedFeedback<string>();
  const searching = query.trim().length > 0;
  const searchResults = useMemo(
    () => matchPresets(props.presets, props.dictionary, query),
    [props.dictionary, props.presets, query],
  );
  const visiblePresets = useMemo(() => {
    if (similarSource) {
      return getSimilarPresets(props.presets, similarSource);
    }

    if (searching) {
      return searchResults;
    }

    if (category === "all") {
      return props.presets;
    }

    return props.presets.filter((preset) => preset.category === category);
  }, [category, props.presets, searchResults, searching, similarSource]);
  const currentTag = searching || similarSource ? "all" : category;

  // 點擊卡片：複製並加入托盤；拖移後略過 click
  const handleCardClick = async (preset: PresetKaomoji) => {
    if (props.consumeDragClick?.()) {
      return;
    }

    props.onAddToTray(preset.text);
    const ok = await copyText(preset.text);

    if (!ok) {
      return;
    }

    props.onCopied(preset.text);
    copied.flash(preset.id);
  };

  // 搜尋時改看全部，並離開相似結果
  const handleQueryChange = (value: string) => {
    setQuery(value);
    setSimilarSource(null);

    if (value.trim()) {
      setCategory("all");
    }
  };

  // 切換分類時留在首頁，並清掉搜尋與相似結果
  const handleCategoryChange = (nextCategory: CategoryNavCurrent) => {
    setCategory(nextCategory);
    setQuery("");
    setSimilarSource(null);
  };

  // 改看相似結果；若正在搜尋，先清掉關鍵字
  const handleShowSimilar = (preset: PresetKaomoji) => {
    setQuery("");
    setCategory("all");
    setSimilarSource(preset);
  };

  // 從相似結果回到全部列表
  const handleBackToList = () => {
    setSimilarSource(null);
  };

  // 進入相似結果後，把提示列捲進畫面，方便返回列表
  useEffect(() => {
    if (!similarSource) {
      return;
    }

    const bar = similarBarRef.current;

    if (!bar) {
      return;
    }

    const helper = document.querySelector<HTMLElement>("[data-drop-canvas]");
    const helperHeight = helper?.getBoundingClientRect().height ?? 0;
    const top = window.scrollY + bar.getBoundingClientRect().top - helperHeight - 8;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }, [similarSource]);

  return (
    <CategoryDirectory
      locale={props.locale}
      dictionary={props.dictionary}
      current={currentTag}
      query={query}
      navMode="filter"
      onQueryChange={handleQueryChange}
      onCategoryChange={handleCategoryChange}
    >
      {similarSource ? (
        <div
          ref={similarBarRef}
          className="mt-4 flex flex-wrap items-center justify-between gap-3 border border-neutral-300 px-3 py-2"
        >
          <p className="text-sm">
            {interpolate(props.dictionary.home.wallSimilarStatus, {
              text: similarSource.text,
            })}
          </p>
          <button
            type="button"
            onClick={handleBackToList}
            className="min-h-11 border border-neutral-400 px-3 text-sm"
          >
            {props.dictionary.home.wallSimilarBack}
          </button>
        </div>
      ) : null}
      {visiblePresets.length === 0 ? (
        <p className="mt-4 text-sm text-neutral-600">
          {searching
            ? props.dictionary.directory.searchEmpty
            : props.dictionary.home.wallSimilarEmpty}
        </p>
      ) : (
        <PresetCardGrid
          dictionary={props.dictionary}
          items={visiblePresets}
          isCopied={copied.isActive}
          draggable
          onCopy={handleCardClick}
          onSimilar={handleShowSimilar}
          onItemPointerDown={props.onItemPointerDown}
        />
      )}
    </CategoryDirectory>
  );
};

export default HomeDirectory;
