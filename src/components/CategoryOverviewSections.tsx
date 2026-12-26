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

// Types
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale, PresetCategory, PresetKaomoji } from "@/types/kaomoji";

const OVERVIEW_PREVIEW_LIMIT = 8;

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

  return (
    <div className="mt-4 flex flex-col gap-8">
      {KAOMOJI_CATEGORY_GROUPS.flatMap((group) =>
        group.categories.map((category) => {
          const presets = getPresetsByCategory(category);
          const preview = presets.slice(0, OVERVIEW_PREVIEW_LIMIT);

          return (
            <section key={category} className="flex flex-col">
              <h2 className="text-sm font-medium">
                {props.dictionary.categories[category]}
              </h2>
              <PresetCardGrid
                dictionary={props.dictionary}
                items={preview}
                isCopied={props.isCopied}
                draggable={props.draggable}
                onCopy={props.onCopy}
                onSimilar={props.onSimilar}
                onItemPointerDown={props.onItemPointerDown}
              />
              <div className="mt-2 flex justify-end">
                {moreMode === "filter" ? (
                  <button
                    type="button"
                    onClick={() => props.onViewMore?.(category)}
                    className="inline-flex min-h-11 items-center text-sm underline"
                  >
                    {props.dictionary.directory.viewMore}
                  </button>
                ) : (
                  <Link
                    href={getLocalizedPath(props.locale, `/kaomoji/${category}`)}
                    className="inline-flex min-h-11 items-center text-sm underline"
                  >
                    {props.dictionary.directory.viewMore}
                  </Link>
                )}
              </div>
            </section>
          );
        }),
      )}
    </div>
  );
};

export default CategoryOverviewSections;
