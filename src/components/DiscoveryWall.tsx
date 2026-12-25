"use client";

// React
import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";

// Third-party
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

// Components
import CopiedMark from "@/components/CopiedMark";
import SectionHeading from "@/components/SectionHeading";

// Hooks
import { useCopiedFeedback } from "@/hooks/use-copied-feedback";

// Utils & Configs
import { copyText } from "@/lib/clipboard";
import { LAYOUT_TRANSITION } from "@/lib/motion";
import { interpolate } from "@/lib/seo";
import { getSimilarPresets } from "@/lib/similar-kaomoji";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";
import type { PresetKaomoji } from "@/types/kaomoji";

const WALL_FILTERS = [
  "all",
  "cute",
  "happy",
  "sad",
  "angry",
  "cat",
  "couple",
  "shrug",
] as const;

const CUTE_CATEGORIES = new Set(["happy", "love", "couple", "cat"]);

type WallFilter = (typeof WALL_FILTERS)[number];

type DiscoveryWallProps = {
  dictionary: Dictionary;
  presets: PresetKaomoji[];
  onAddToTray: (text: string) => void;
  onCopied: (text: string) => void;
  onItemPointerDown?: (text: string, event: PointerEvent<HTMLButtonElement>) => void;
  consumeDragClick?: () => boolean;
};

// 依篩選條件取出主牆項目
const filterPresets = (presets: PresetKaomoji[], filter: WallFilter) => {
  if (filter === "all") {
    return presets;
  }

  if (filter === "cute") {
    return presets.filter((preset) => CUTE_CATEGORIES.has(preset.category));
  }

  return presets.filter((preset) => preset.category === filter);
};

// 探索型打散主牆：點卡片複製並加入托盤，拖曳可放到畫布，相似則牆內切換
const DiscoveryWall = (props: DiscoveryWallProps) => {
  const similarBarRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<WallFilter>("all");
  const [similarSource, setSimilarSource] = useState<PresetKaomoji | null>(null);
  const copied = useCopiedFeedback<string>();
  const reduceMotion = useReducedMotion();
  const visiblePresets = useMemo(() => {
    if (similarSource) {
      return getSimilarPresets(props.presets, similarSource);
    }

    return filterPresets(props.presets, filter);
  }, [filter, props.presets, similarSource]);

  // 點擊卡片：複製並加入托盤，不改動目前畫布；拖移後略過 click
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

  // 切換標籤時離開相似結果，回到原本篩選牆
  const handleFilterClick = (item: WallFilter) => {
    setSimilarSource(null);
    setFilter(item);
  };

  // 牆內切換成與這張卡片相似的結果
  const handleShowSimilar = (preset: PresetKaomoji) => {
    setSimilarSource(preset);
  };

  // 從相似結果回到目前標籤列表
  const handleBackToList = () => {
    setSimilarSource(null);
  };

  // 進入相似結果後，把「正在查看」提示列捲進畫面，方便返回列表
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
    <section className="border border-neutral-300 p-4">
      <SectionHeading
        title={props.dictionary.home.wallTitle}
        hint={props.dictionary.home.wallHint}
        helpLabel={props.dictionary.help.open}
      />
      <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
        {WALL_FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => handleFilterClick(item)}
            className={`inline-flex min-h-11 shrink-0 items-center border px-3 text-sm ${
              filter === item
                ? "border-neutral-900 bg-neutral-900 text-white"
                : "border-neutral-300"
            }`}
          >
            {props.dictionary.categories[item]}
          </button>
        ))}
      </div>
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
                    onPointerDown={(event) => props.onItemPointerDown?.(item.text, event)}
                    onClick={() => handleCardClick(item)}
                    onContextMenu={(event) => event.preventDefault()}
                    className="kaopop-wall-drag-source min-h-11 px-3 py-2 text-left"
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
    </section>
  );
};

export default DiscoveryWall;
