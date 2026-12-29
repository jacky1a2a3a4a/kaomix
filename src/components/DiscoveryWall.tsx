"use client";

// React
import { useMemo, type PointerEvent } from "react";

// Third-party
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

// Components
import CopiedMark from "@/components/CopiedMark";
import SectionHeading from "@/components/SectionHeading";
import SimilarStatusBar from "@/components/SimilarStatusBar";

// Hooks
import { useCopiedFeedback } from "@/hooks/use-copied-feedback";
import { useSimilarBrowse } from "@/hooks/use-similar-browse";

// Utils & Configs
import { trackEvent, type DiscoveryOrigin } from "@/lib/analytics";
import { copyText } from "@/lib/clipboard";
import { LAYOUT_TRANSITION } from "@/lib/motion";
import { getSimilarBackLabel } from "@/lib/similar-back-label";
import { getSimilarPresets } from "@/lib/similar-kaomoji";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";
import type { PresetKaomoji } from "@/types/kaomoji";

type DiscoveryWallProps = {
  dictionary: Dictionary;
  origin: DiscoveryOrigin;
  title: string;
  hint: string;
  presets: PresetKaomoji[];
  allPresets: PresetKaomoji[];
  onAddToTray: (text: string) => void;
  onCopied?: (text: string) => void;
  onItemPointerDown?: (text: string, event: PointerEvent<HTMLButtonElement>) => void;
  consumeDragClick?: () => boolean;
};

// 首頁卡片牆：最新與探索共用，點卡片複製並加入托盤
const DiscoveryWall = (props: DiscoveryWallProps) => {
  const similar = useSimilarBrowse({ origin: props.origin, offsetForCanvas: true });
  const copied = useCopiedFeedback<string>();
  const reduceMotion = useReducedMotion();
  const visiblePresets = useMemo(() => {
    if (similar.similarSource) {
      return getSimilarPresets(props.allPresets, similar.similarSource);
    }

    return props.presets;
  }, [props.allPresets, props.presets, similar.similarSource]);
  const similarBackLabel = getSimilarBackLabel(props.dictionary, props.title);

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

    props.onCopied?.(preset.text);
    copied.flash(preset.id);
    trackEvent("copy_kaomoji", {
      origin: props.origin,
      view_mode: similar.similarSource ? "similar" : "default",
    });
  };

  // 牆內切換成與這張卡片相似的結果
  const handleShowSimilar = (preset: PresetKaomoji) => {
    similar.showSimilar(preset);
  };

  return (
    <section className="border border-neutral-300 p-4">
      <SectionHeading
        title={props.title}
        hint={props.hint}
        helpLabel={props.dictionary.help.open}
      />
      {similar.similarSource ? (
        <SimilarStatusBar
          dictionary={props.dictionary}
          text={similar.similarSource.text}
          backLabel={similarBackLabel}
          barRef={similar.similarBarRef}
          onBack={similar.backToList}
        />
      ) : null}
      {visiblePresets.length === 0 ? (
        <p className="mt-4 text-sm text-neutral-600">
          {props.dictionary.home.wallSimilarEmpty}
        </p>
      ) : (
        <ul className="relative mt-4 flex flex-wrap justify-center gap-3">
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
