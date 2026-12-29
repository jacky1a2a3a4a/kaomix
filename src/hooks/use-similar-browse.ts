"use client";

// React
import { useEffect, useRef, useState } from "react";

// Utils & Configs
import { trackEvent, type PresetListOrigin } from "@/lib/analytics";

// Types
import type { PresetKaomoji } from "@/types/kaomoji";

type UseSimilarBrowseOptions = {
  origin: PresetListOrigin;
  offsetForCanvas?: boolean;
};

// 相似結果：記住進入前的捲動位置，返回時還原
export const useSimilarBrowse = (options: UseSimilarBrowseOptions) => {
  const similarBarRef = useRef<HTMLDivElement>(null);
  const savedScrollY = useRef<number | null>(null);
  const [similarSource, setSimilarSource] = useState<PresetKaomoji | null>(null);

  // 進入相似結果；若已在相似中，保留第一次記下的捲動位置
  const showSimilar = (preset: PresetKaomoji) => {
    if (savedScrollY.current == null) {
      savedScrollY.current = window.scrollY;
    }

    setSimilarSource(preset);
    trackEvent("view_similar", { origin: options.origin });
  };

  // 離開相似結果，回到進入前的列表
  const backToList = () => {
    setSimilarSource(null);
  };

  // 進入相似時捲到提示列；返回時還原先前捲動位置
  useEffect(() => {
    if (similarSource) {
      const bar = similarBarRef.current;

      if (!bar) {
        return;
      }

      if (options.offsetForCanvas) {
        const helper = document.querySelector<HTMLElement>("[data-drop-canvas]");
        const helperHeight = helper?.getBoundingClientRect().height ?? 0;
        const top = window.scrollY + bar.getBoundingClientRect().top - helperHeight - 8;
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
        return;
      }

      bar.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    if (savedScrollY.current == null) {
      return;
    }

    const top = savedScrollY.current;
    savedScrollY.current = null;
    window.scrollTo({ top });
  }, [options.offsetForCanvas, similarSource]);

  return {
    similarBarRef,
    similarSource,
    showSimilar,
    backToList,
  };
};
