"use client";

// React
import { useEffect, useMemo, useRef, useState } from "react";

// Components
import CategoryNav from "@/components/CategoryNav";
import PageBreadcrumb from "@/components/PageBreadcrumb";
import SectionHeading from "@/components/SectionHeading";

// Hooks
import { useStoredList } from "@/hooks/use-stored-list";

// Utils & Configs
import { copyText } from "@/lib/clipboard";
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

const COPIED_MS = 1600;

type CategoryLibraryProps = {
  locale: Locale;
  dictionary: Dictionary;
  category: PresetCategory;
  presets: PresetKaomoji[];
  allPresets: PresetKaomoji[];
};

// 分類專頁：列出該類顏文字，並支援複製、托盤與相似
const CategoryLibrary = (props: CategoryLibraryProps) => {
  const similarBarRef = useRef<HTMLDivElement>(null);
  const [tray, setTray] = useStoredList(STORAGE_KEYS.tray);
  const [recent, setRecent] = useStoredList(STORAGE_KEYS.recent);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [similarSource, setSimilarSource] = useState<PresetKaomoji | null>(null);
  const categoryLabel = props.dictionary.categories[props.category];
  const visiblePresets = useMemo(() => {
    if (similarSource) {
      return getSimilarPresets(props.allPresets, similarSource);
    }

    return props.presets;
  }, [props.allPresets, props.presets, similarSource]);

  // 寫入最近使用
  const rememberRecent = (text: string) => {
    if (!text) {
      return;
    }

    setRecent(prependUnique(recent, text, RECENT_LIMIT));
  };

  // 點擊卡片：複製並加入托盤
  const handleCardClick = async (preset: PresetKaomoji) => {
    setTray(prependUnique(tray, preset.text, TRAY_LIMIT));
    const ok = await copyText(preset.text);

    if (!ok) {
      return;
    }

    rememberRecent(preset.text);
    setCopiedId(preset.id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === preset.id ? null : current));
    }, COPIED_MS);
  };

  // 牆內切換成與這張卡片相似的結果
  const handleShowSimilar = (preset: PresetKaomoji) => {
    setSimilarSource(preset);
  };

  // 從相似結果回到目前分類列表
  const handleBackToList = () => {
    setSimilarSource(null);
  };

  // 進入相似結果後，把提示列捲進畫面
  useEffect(() => {
    if (!similarSource) {
      return;
    }

    similarBarRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [similarSource]);

  const pageTitle = interpolate(props.dictionary.categoryPage.title, {
    category: categoryLabel,
  });

  return (
    <main className="flex flex-col gap-4">
      <PageBreadcrumb
        locale={props.locale}
        label={props.dictionary.breadcrumb.label}
        homeLabel={props.dictionary.nav.home}
        current={pageTitle}
      />
      <CategoryNav
        locale={props.locale}
        dictionary={props.dictionary}
        current={props.category}
      />
      <section className="border border-neutral-300 p-4">
        <SectionHeading
          as="h1"
          title={pageTitle}
          hint={props.dictionary.categoryPage.hint}
          helpLabel={props.dictionary.help.open}
        />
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
            {props.dictionary.home.wallSimilarEmpty}
          </p>
        ) : (
          <ul className="mt-4 flex flex-wrap gap-3">
            {visiblePresets.map((item) => (
              <li key={item.id} className="flex flex-col border border-neutral-300">
                <button
                  type="button"
                  onClick={() => handleCardClick(item)}
                  className="min-h-11 px-3 py-2 text-left"
                >
                  {copiedId === item.id ? props.dictionary.canvas.copied : item.text}
                </button>
                <button
                  type="button"
                  onClick={() => handleShowSimilar(item)}
                  className="min-h-11 border-t border-neutral-300 px-3 text-sm"
                >
                  {props.dictionary.home.wallSimilar}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
};

export default CategoryLibrary;
