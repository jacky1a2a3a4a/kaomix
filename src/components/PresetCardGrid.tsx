"use client";

// React
import { type PointerEvent } from "react";

// Third-party
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

// Components
import CopiedMark from "@/components/CopiedMark";

// Utils & Configs
import { LAYOUT_TRANSITION } from "@/lib/motion";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";
import type { PresetKaomoji } from "@/types/kaomoji";

type PresetCardGridProps = {
  dictionary: Dictionary;
  items: PresetKaomoji[];
  isCopied: (id: string) => boolean;
  draggable?: boolean;
  onCopy: (preset: PresetKaomoji) => void;
  onSimilar: (preset: PresetKaomoji) => void;
  onItemPointerDown?: (text: string, event: PointerEvent<HTMLButtonElement>) => void;
};

// 圖鑑與探索共用的顏文字卡片列表
const PresetCardGrid = (props: PresetCardGridProps) => {
  const reduceMotion = useReducedMotion();

  return (
    <ul className="relative mt-4 flex flex-wrap gap-3">
      <AnimatePresence mode="popLayout">
        {props.items.map((item) => {
          const copiedActive = props.isCopied(item.id);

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
                onClick={() => props.onCopy(item)}
                onContextMenu={
                  props.draggable ? (event) => event.preventDefault() : undefined
                }
                className={`min-h-11 px-3 py-2 text-left ${
                  props.draggable ? "kaopop-wall-drag-source" : ""
                }`}
              >
                {item.text}
              </button>
              <button
                type="button"
                onClick={() => props.onSimilar(item)}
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
  );
};

export default PresetCardGrid;
