"use client";

// React
import { useMemo, useState } from "react";

// Components
import CategoryDirectory from "@/components/CategoryDirectory";
import CategoryOverviewSections from "@/components/CategoryOverviewSections";
import PageBreadcrumb from "@/components/PageBreadcrumb";
import PresetCardGrid from "@/components/PresetCardGrid";
import SavedList from "@/components/SavedList";
import SimilarStatusBar from "@/components/SimilarStatusBar";

// Hooks
import { useCopiedFeedback } from "@/hooks/use-copied-feedback";
import { useSearchTracking } from "@/hooks/use-search-tracking";
import { useSimilarBrowse } from "@/hooks/use-similar-browse";
import { useStoredList } from "@/hooks/use-stored-list";

// Utils & Configs
import { getLocalizedPath } from "@/i18n/config";
import { trackEvent } from "@/lib/analytics";
import { copyText } from "@/lib/clipboard";
import { matchPresets } from "@/lib/search-kaomoji";
import { interpolate } from "@/lib/seo";
import { getSimilarBackLabel } from "@/lib/similar-back-label";
import { getSimilarPresets } from "@/lib/similar-kaomoji";
import { prependUnique, STORAGE_KEYS, TRAY_LIMIT } from "@/lib/storage";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale, PresetCategory, PresetKaomoji } from "@/types/kaomoji";

const LIST_PAGE_SIZE = 48;

type CategoryLibraryProps = {
  locale: Locale;
  dictionary: Dictionary;
  category?: PresetCategory;
  presets: PresetKaomoji[];
  allPresets: PresetKaomoji[];
};

// 圖鑑整合頁：收藏，以及搜尋與分類卡片
const CategoryLibrary = (props: CategoryLibraryProps) => {
  const [favorites, setFavorites] = useStoredList(STORAGE_KEYS.favorites);
  const [tray, setTray] = useStoredList(STORAGE_KEYS.tray);
  const [query, setQuery] = useState("");
  const [listVisibleCount, setListVisibleCount] = useState(LIST_PAGE_SIZE);
  const [visibleCountCategory, setVisibleCountCategory] = useState(props.category);
  const similar = useSimilarBrowse({ origin: "directory" });
  const copied = useCopiedFeedback<string>();
  const searching = query.trim().length > 0;
  const isOverview = !props.category;

  // 換分類時回到第一批卡片
  if (visibleCountCategory !== props.category) {
    setVisibleCountCategory(props.category);
    setListVisibleCount(LIST_PAGE_SIZE);
  }
  const searchResults = useMemo(
    () => matchPresets(props.allPresets, props.dictionary, query),
    [props.allPresets, props.dictionary, query],
  );
  useSearchTracking(query, searchResults.length, "directory");
  const visiblePresets = useMemo(() => {
    if (similar.similarSource) {
      return getSimilarPresets(props.allPresets, similar.similarSource);
    }

    if (searching) {
      return searchResults.slice(0, listVisibleCount);
    }

    return props.presets.slice(0, listVisibleCount);
  }, [
    listVisibleCount,
    props.allPresets,
    props.presets,
    searchResults,
    searching,
    similar.similarSource,
  ]);
  const pageTitle = props.category
    ? interpolate(props.dictionary.categoryPage.title, {
        category: props.dictionary.categories[props.category],
      })
    : props.dictionary.directory.title;
  const breadcrumbCurrent = props.category
    ? props.dictionary.categories[props.category]
    : props.dictionary.directory.title;
  const currentTag = searching
    ? isOverview
      ? "all"
      : undefined
    : (props.category ?? "all");
  const similarBackLabel = searching
    ? getSimilarBackLabel(props.dictionary, props.dictionary.home.similarBackSearch)
    : props.category
      ? getSimilarBackLabel(
          props.dictionary,
          props.dictionary.categories[props.category],
        )
      : getSimilarBackLabel(props.dictionary, props.dictionary.categories.all);
  const showOverviewSections =
    isOverview && !searching && !similar.similarSource;
  const hasMoreResults =
    !similar.similarSource &&
    (searching
      ? searchResults.length > listVisibleCount
      : Boolean(props.category) && props.presets.length > listVisibleCount);

  // 從收藏夾移除一筆
  const handleRemoveFavorite = (text: string) => {
    setFavorites(favorites.filter((item) => item !== text));
  };

  // 把顏文字加入托盤最前方
  const handleAddToTray = (text: string) => {
    setTray(prependUnique(tray, text, TRAY_LIMIT));
  };

  // 點擊卡片：複製並加入托盤
  const handleCardClick = async (preset: PresetKaomoji) => {
    handleAddToTray(preset.text);
    const ok = await copyText(preset.text);

    if (!ok) {
      return;
    }

    copied.flash(preset.id);
    trackEvent("copy_kaomoji", {
      origin: "directory",
      view_mode: similar.similarSource ? "similar" : searching ? "search" : "default",
    });
  };

  // 更新搜尋關鍵字，並離開相似結果
  const handleQueryChange = (value: string) => {
    setQuery(value);
    setListVisibleCount(LIST_PAGE_SIZE);
    similar.backToList();
  };

  // 圖鑑內切換成與這張卡片相似的結果
  const handleShowSimilar = (preset: PresetKaomoji) => {
    similar.showSimilar(preset);
  };

  // 搜尋或分類列表再多顯示一批
  const handleShowMore = () => {
    setListVisibleCount((count) => count + LIST_PAGE_SIZE);
  };

  return (
    <main className="flex flex-col gap-4">
      <PageBreadcrumb
        locale={props.locale}
        label={props.dictionary.breadcrumb.label}
        homeLabel={props.dictionary.nav.home}
        current={breadcrumbCurrent}
        parents={
          props.category
            ? [
                {
                  href: getLocalizedPath(props.locale, "/kaomoji"),
                  label: props.dictionary.directory.title,
                },
              ]
            : undefined
        }
      />
      <h1 className="sr-only">{pageTitle}</h1>
      <SavedList
        dictionary={props.dictionary}
        title={props.dictionary.saved.favorites}
        empty={props.dictionary.saved.empty}
        items={favorites}
        onRemove={handleRemoveFavorite}
      />
      <CategoryDirectory
        locale={props.locale}
        dictionary={props.dictionary}
        current={currentTag}
        query={query}
        onQueryChange={handleQueryChange}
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
            onCopy={handleCardClick}
            onSimilar={handleShowSimilar}
          />
        ) : visiblePresets.length === 0 ? (
          <p className="mt-4 text-sm text-neutral-600">
            {similar.similarSource
              ? props.dictionary.home.wallSimilarEmpty
              : searching
                ? props.dictionary.directory.searchEmpty
                : props.dictionary.home.wallSimilarEmpty}
          </p>
        ) : (
          <>
            <PresetCardGrid
              dictionary={props.dictionary}
              items={visiblePresets}
              isCopied={copied.isActive}
              onCopy={handleCardClick}
              onSimilar={handleShowSimilar}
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
    </main>
  );
};

export default CategoryLibrary;
