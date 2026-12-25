"use client";

// React
import { useEffect, useMemo, useRef, useState } from "react";

// Third-party
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

// Components
import CategoryDirectory from "@/components/CategoryDirectory";
import CopiedMark from "@/components/CopiedMark";
import PageBreadcrumb from "@/components/PageBreadcrumb";
import SavedList from "@/components/SavedList";

// Hooks
import { useCopiedFeedback } from "@/hooks/use-copied-feedback";
import { useStoredList } from "@/hooks/use-stored-list";

// Utils & Configs
import { getLocalizedPath } from "@/i18n/config";
import { copyText } from "@/lib/clipboard";
import { LAYOUT_TRANSITION } from "@/lib/motion";
import { matchPresets } from "@/lib/search-kaomoji";
import { interpolate } from "@/lib/seo";
import { getSimilarPresets } from "@/lib/similar-kaomoji";
import {
  prependUnique,
  RECENT_LIMIT,
  STORAGE_KEYS,
  TRAY_LIMIT,
} from "@/lib/storage";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale, PresetCategory, PresetKaomoji } from "@/types/kaomoji";

type CategoryLibraryProps = {
  locale: Locale;
  dictionary: Dictionary;
  category?: PresetCategory;
  presets: PresetKaomoji[];
  allPresets: PresetKaomoji[];
};

// 圖鑑整合頁：收藏、最近使用，以及搜尋與分類卡片
const CategoryLibrary = (props: CategoryLibraryProps) => {
  const similarBarRef = useRef<HTMLDivElement>(null);
  const [favorites, setFavorites] = useStoredList(STORAGE_KEYS.favorites);
  const [recent, setRecent] = useStoredList(STORAGE_KEYS.recent);
  const [tray, setTray] = useStoredList(STORAGE_KEYS.tray);
  const [query, setQuery] = useState("");
  const [similarSource, setSimilarSource] = useState<PresetKaomoji | null>(null);
  const copied = useCopiedFeedback<string>();
  const reduceMotion = useReducedMotion();
  const searching = query.trim().length > 0;
  const searchResults = useMemo(
    () => matchPresets(props.allPresets, props.dictionary, query),
    [props.allPresets, props.dictionary, query],
  );
  const visiblePresets = useMemo(() => {
    if (searching) {
      return searchResults;
    }

    if (similarSource) {
      return getSimilarPresets(props.allPresets, similarSource);
    }

    return props.presets;
  }, [props.allPresets, props.presets, searchResults, searching, similarSource]);
  const pageTitle = props.category
    ? interpolate(props.dictionary.categoryPage.title, {
        category: props.dictionary.categories[props.category],
      })
    : props.dictionary.directory.title;

  // 從收藏夾移除一筆
  const handleRemoveFavorite = (text: string) => {
    setFavorites(favorites.filter((item) => item !== text));
  };

  // 寫入最近使用
  const rememberRecent = (text: string) => {
    if (!text) {
      return;
    }

    setRecent(prependUnique(recent, text, RECENT_LIMIT));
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

    rememberRecent(preset.text);
    copied.flash(preset.id);
  };

  // 更新搜尋關鍵字，並離開相似結果
  const handleQueryChange = (value: string) => {
    setQuery(value);
    setSimilarSource(null);
  };

  // 圖鑑內切換成與這張卡片相似的結果
  const handleShowSimilar = (preset: PresetKaomoji) => {
    setSimilarSource(preset);
  };

  // 從相似結果回到目前列表
  const handleBackToList = () => {
    setSimilarSource(null);
  };

  // 進入相似結果後，把「正在查看」提示列捲進畫面，方便返回列表
  useEffect(() => {
    if (!similarSource || searching) {
      return;
    }

    similarBarRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [searching, similarSource]);

  return (
    <main className="flex flex-col gap-4">
      <PageBreadcrumb
        locale={props.locale}
        label={props.dictionary.breadcrumb.label}
        homeLabel={props.dictionary.nav.home}
        current={pageTitle}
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
      <SavedList
        dictionary={props.dictionary}
        title={props.dictionary.saved.recent}
        empty={props.dictionary.saved.emptyRecent}
        items={recent}
      />
      <CategoryDirectory
        locale={props.locale}
        dictionary={props.dictionary}
        presets={props.allPresets}
        current={props.category ?? "all"}
        query={query}
        showResults={false}
        onQueryChange={handleQueryChange}
      >
        {similarSource && !searching ? (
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
          <ul className="relative mt-4 flex flex-wrap gap-3">
            <AnimatePresence mode="popLayout">
              {visiblePresets.map((item) => {
                const copiedActive = copied.isActive(item.id);

                return (
                  <motion.li
                    key={item.id}
                    layout
                    initial={false}
                    exit={reduceMotion ? undefined : { opacity: 0 }}
                    transition={reduceMotion ? { duration: 0 } : LAYOUT_TRANSITION}
                    className="flex flex-col border border-neutral-300"
                  >
                    <button
                      type="button"
                      onClick={() => handleCardClick(item)}
                      className="min-h-11 px-3 py-2 text-left"
                    >
                      {item.text}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleShowSimilar(item)}
                      className={`inline-flex h-6 w-0 min-w-full items-center justify-center gap-0.5 overflow-hidden border-t px-1 text-[10px] leading-none ${
                        copiedActive
                          ? "border-neutral-900 bg-neutral-900 text-white"
                          : "border-neutral-200 text-neutral-400"
                      }`}
                    >
                      <CopiedMark
                        show={copiedActive}
                        label={props.dictionary.home.wallCopied}
                        idleLabel={props.dictionary.home.wallSimilar}
                      />
                    </button>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
        )}
      </CategoryDirectory>
    </main>
  );
};

export default CategoryLibrary;
