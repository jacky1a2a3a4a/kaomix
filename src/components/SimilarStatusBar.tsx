"use client";

// React
import type { RefObject } from "react";

// Utils & Configs
import { interpolate } from "@/lib/seo";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";

type SimilarStatusBarProps = {
  dictionary: Dictionary;
  text: string;
  backLabel: string;
  barRef: RefObject<HTMLDivElement | null>;
  onBack: () => void;
};

// 相似結果提示列：說明目前來源，並回到進入相似前的瀏覽狀態
const SimilarStatusBar = (props: SimilarStatusBarProps) => {
  const { dictionary, text, backLabel, barRef, onBack } = props;

  return (
    <div
      ref={barRef}
      className="mt-4 flex items-center gap-3 border border-neutral-300 px-3 py-2 md:justify-center"
    >
      <div className="min-w-0 flex-1 md:flex-none">
        <div className="flex flex-col items-start gap-1 md:hidden">
          <p className="text-left text-sm">
            {dictionary.home.wallSimilarStatusMobile}
          </p>
          <p className="wrap-anywhere text-left text-sm">{text}</p>
        </div>
        <p className="hidden text-sm md:block">
          {interpolate(dictionary.home.wallSimilarStatus, {
            text,
          })}
        </p>
      </div>
      <button
        type="button"
        onClick={onBack}
        className="min-h-11 shrink-0 border border-neutral-400 px-3 text-sm"
      >
        {backLabel}
      </button>
    </div>
  );
};

export default SimilarStatusBar;
