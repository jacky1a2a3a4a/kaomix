// Utils & Configs
import { interpolate } from "@/lib/seo";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";

// 組出相似結果的返回按鈕文字
export const getSimilarBackLabel = (dictionary: Dictionary, target: string) =>
  interpolate(dictionary.home.wallSimilarBack, { target });
