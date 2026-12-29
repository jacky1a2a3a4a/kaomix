"use client";

// React
import type { PointerEvent } from "react";

// Next.js
import Link from "next/link";

// Components
import PresetCardGrid from "@/components/PresetCardGrid";

// Utils & Configs
import { getPresetsByCategory } from "@/data";
import { getLocalizedPath, KAOMOJI_CATEGORY_GROUPS } from "@/i18n/config";
import { trackEvent } from "@/lib/analytics";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale, PresetCategory, PresetKaomoji } from "@/types/kaomoji";

const OVERVIEW_PREVIEW_LIMIT = 8;
// 用負邊距保留 44px 點擊範圍，同時不撐高標題列
const VIEW_MORE_CLASS_NAME =
  "-my-3 inline-flex min-h-11 shrink-0 items-center text-sm underline";

type CategoryOverviewSectionsProps = {
  locale: Locale;
  dictionary: Dictionary;
  isCopied: (id: string) => boolean;
  moreMode?: "link" | "filter";
  draggable?: boolean;
  onCopy: (preset: PresetKaomoji) => void;
  onSimilar: (preset: PresetKaomoji) => void;
  onViewMore?: (category: PresetCategory) => void;
  onItemPointerDown?: (text: string, event: PointerEvent<HTMLButtonElement>) => void;
};

// 圖鑑全部狀態：依標籤分段預覽，不顯示主分類組名
const CategoryOverviewSections = (props: CategoryOverviewSectionsProps) => {
  const moreMode = props.moreMode ?? "link";

  // 從分段預覽進入分類時記錄
  const handleViewMore = (category: PresetCategory) => {
    trackEvent("select_category", {
      origin: moreMode === "filter" ? "home_directory" : "directory",
      category,
    });

    if (moreMode === "filter") {
      props.onViewMore?.(category);
    }
  };

  return (
    <div className="mt-4 flex flex-col gap-8">
      {KAOMOJI_CATEGORY_GROUPS.flatMap((group) =>
        group.categories.map((category) => {
          const presets = getPresetsByCategory(category);
          const preview = presets.slice(0, OVERVIEW_PREVIEW_LIMIT);

          return (
            <section key={category} className="flex flex-col">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-sm font-medium">
                  {props.dictionary.categories[category]}
                </h2>
                {moreMode === "filter" ? (
                  <button
                    type="button"
                    onClick={() => handleViewMore(category)}
                    className={VIEW_MORE_CLASS_NAME}
                  >
                    {props.dictionary.directory.viewMore}
                  </button>
                ) : (
                  <Link
                    href={getLocalizedPath(props.locale, `/kaomoji/${category}`)}
                    onClick={() => handleViewMore(category)}
                    className={VIEW_MORE_CLASS_NAME}
                  >
                    {props.dictionary.directory.viewMore}
                  </Link>
                )}
              </div>
              <PresetCardGrid
                dictionary={props.dictionary}
                items={preview}
                isCopied={props.isCopied}
                draggable={props.draggable}
                onCopy={props.onCopy}
                onSimilar={props.onSimilar}
                onItemPointerDown={props.onItemPointerDown}
              />
            </section>
          );
        }),
      )}
    </div>
  );
};

export default CategoryOverviewSections;
