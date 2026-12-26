// Utils & Configs
import { isPresetCategory } from "@/i18n/config";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";
import type { PresetKaomoji } from "@/types/kaomoji";

// 依關鍵字比對顏文字本身、分類名稱或標籤
export const matchPresets = (
  presets: PresetKaomoji[],
  dictionary: Dictionary,
  query: string,
) => {
  const keyword = query.trim().toLowerCase();

  if (!keyword) {
    return [];
  }

  return presets.filter((preset) => {
    const categoryLabel = dictionary.categories[preset.category].toLowerCase();
    const tagText = preset.tags
      .map((tag) => {
        if (isPresetCategory(tag)) {
          return `${tag} ${dictionary.categories[tag]}`;
        }

        return tag;
      })
      .join(" ")
      .toLowerCase();

    return (
      preset.text.toLowerCase().includes(keyword) ||
      preset.category.includes(keyword) ||
      categoryLabel.includes(keyword) ||
      tagText.includes(keyword)
    );
  });
};
