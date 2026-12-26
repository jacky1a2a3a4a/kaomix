// Types
import type { PresetCategory, PresetKaomoji } from "@/types/kaomoji";

// 判斷顏文字是否屬於指定分類，主分類或標籤符合都算
export const presetInCategory = (
  preset: PresetKaomoji,
  category: PresetCategory,
) => preset.category === category || preset.tags.includes(category);
