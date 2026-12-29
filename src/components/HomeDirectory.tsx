"use client";

// React
import { useMemo, useState, type PointerEvent } from "react";

// Components
import CategoryDirectory from "@/components/CategoryDirectory";
import type { CategoryNavCurrent } from "@/components/CategoryNav";
import CategoryOverviewSections from "@/components/CategoryOverviewSections";
import PresetCardGrid from "@/components/PresetCardGrid";
import SimilarStatusBar from "@/components/SimilarStatusBar";

// Hooks
import { useCopiedFeedback } from "@/hooks/use-copied-feedback";
import { useSearchTracking } from "@/hooks/use-search-tracking";
import { useSimilarBrowse } from "@/hooks/use-similar-browse";

// Utils & Configs
import { trackEvent } from "@/lib/analytics";
import { copyText } from "@/lib/clipboard";
import { presetInCategory } from "@/lib/preset-category";
import { matchPresets } from "@/lib/search-kaomoji";
import { getSimilarBackLabel } from "@/lib/similar-back-label";
import { getSimilarPresets } from "@/lib/similar-kaomoji";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale, PresetCategory, PresetKaomoji } from "@/types/kaomoji";

const LIST_PAGE_SIZE = 48;

type HomeDirectoryProps = {
  locale: Locale;
  dictionary: Dictionary;
  presets: PresetKaomoji[];
  onAddToTray: (text: string) => void;
  onCopied?: (text: string) => void;
  onItemPointerDown?: (text: string, event: PointerEvent<HTMLButtonElement>) => void;
  consumeDragClick?: () => boolean;
};

// 首頁圖鑑：頁內篩選、搜尋、相似與拖曳組合
const HomeDirectory = (props: HomeDirectoryProps) => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryNavCurrent>("all");
  const [listVisibleCount, setListVisibleCount] = useState(LIST_PAGE_SIZE);
  const similar = useSimilarBrowse({
    origin: "home_directory",
    offsetForCanvas: true,
  });
  const copied = useCopiedFeedback<string>();
  const searching = query.trim().length > 0;
  const searchResults = useMemo(
    () => matchPresets(props.presets, props.dictionary, query),
    [props.dictionary, props.presets, query],
  );
  useSearchTracking(query, searchResults.length, "home_directory");
  const visiblePresets = useMemo(() => {
    if (similar.similarSource) {
      return getSimilarPresets(props.presets, similar.similarSource);
    }

    if (searching) {
      return searchResults.slice(0, listVisibleCount);
    }

    if (category === "all") {
      return [];
    }

    return props.presets
      .filter((preset) => presetInCategory(preset, category))
      .slice(0, listVisibleCount);
  }, [
    category,
    listVisibleCount,
    props.presets,
    searchResults,
    searching,
    similar.similarSource,
  ]);
  const categoryResults = useMemo(() => {
    if (searching || category === "all" || similar.similarSource) {
      return [];
    }

    return props.presets.filter((preset) => presetInCategory(preset, category));
  }, [category, props.presets, searching, similar.similarSource]);
  const showOverviewSections =
    category === "all" && !searching && !similar.similarSource;
  const hasMoreResults =
    !similar.similarSource &&
    (searching
      ? searchResults.length > listVisibleCount
      : category !== "all" && categoryResults.length > listVisibleCount);
  const currentTag = searching ? "all" : category;
  const similarBackLabel = searching
    ? getSimilarBackLabel(props.dictionary, props.dictionary.home.similarBackSearch)
    : getSimilarBackLabel(
        props.dictionary,
        category === "all"
          ? props.dictionary.categories.all
          : props.dictionary.categories[category],
      );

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

    props.onCopied?.(preset.text);
    copied.flash(preset.id);
    trackEvent("copy_kaomoji", {
      origin: "home_directory",
      view_mode: similar.similarSource ? "similar" : searching ? "search" : "default",
    });
  };

  // 更新搜尋關鍵字，並離開相似結果
  const handleQueryChange = (value: string) => {
    setQuery(value);
    setListVisibleCount(LIST_PAGE_SIZE);
    similar.backToList();
  };

  // 切換分類時留在首頁，並清掉搜尋與相似結果
  const handleCategoryChange = (nextCategory: CategoryNavCurrent) => {
    setCategory(nextCategory);
    setQuery("");
    setListVisibleCount(LIST_PAGE_SIZE);
    similar.backToList();
  };

  // 從全部分段預覽進入該分類
  const handleViewMore = (nextCategory: PresetCategory) => {
    handleCategoryChange(nextCategory);
  };

  // 改看相似結果，保留目前搜尋或分類
  const handleShowSimilar = (preset: PresetKaomoji) => {
    similar.showSimilar(preset);
  };

  // 搜尋或分類列表再多顯示一批
  const handleShowMore = () => {
    setListVisibleCount((count) => count + LIST_PAGE_SIZE);
  };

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
      {similar.similarSource ? (
        <SimilarStatusBar
          dictionary={props.dictionary}
          text={similar.similarSource.text}
          backLabel={similarBackLabel}
          barRef={similar.similarBarRef}
          onBack={similar.backToList}
        />
      ) : null}
      {showOverviewSections ? (
        <CategoryOverviewSections
          locale={props.locale}
          dictionary={props.dictionary}
          isCopied={copied.isActive}
          moreMode="filter"
          draggable
          onCopy={handleCardClick}
          onSimilar={handleShowSimilar}
          onViewMore={handleViewMore}
          onItemPointerDown={props.onItemPointerDown}
        />
      ) : visiblePresets.length === 0 ? (
        <p className="mt-4 text-sm text-neutral-600">
          {similar.similarSource
            ? props.dictionary.home.wallSimilarEmpty
            : searching
              ? props.dictionary.directory.searchEmpty
              : props.dictionary.directory.browseHint}
        </p>
      ) : (
        <>
          <PresetCardGrid
            dictionary={props.dictionary}
            items={visiblePresets}
            isCopied={copied.isActive}
            draggable
            onCopy={handleCardClick}
            onSimilar={handleShowSimilar}
            onItemPointerDown={props.onItemPointerDown}
          />
          {hasMoreResults ? (
            <button
              type="button"
              onClick={handleShowMore}
              className="mt-4 min-h-11 w-full border border-neutral-400 px-3 text-sm"
            >
              {props.dictionary.directory.showMore}
            </button>
          ) : null}
        </>
      )}
    </CategoryDirectory>
  );
};

export default HomeDirectory;
