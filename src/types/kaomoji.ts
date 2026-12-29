export type Locale = "en" | "zh-tw" | "ja" | "ko" | "es";

export type PartCategory =
  | "frame"
  | "ears"
  | "eyes"
  | "cheeks"
  | "mouth"
  | "arms"
  | "decor"
  | "effect"
  | "symbol"
  | "object";

export type PresetCategory =
  | "happy"
  | "sad"
  | "angry"
  | "love"
  | "shrug"
  | "shy"
  | "surprised"
  | "sleepy"
  | "cat"
  | "animal"
  | "cute"
  | "jirai"
  | "ryousan"
  | "coquette"
  | "couple"
  | "festival"
  | "frame"
  | "hug";

export type CategoryGroupId = "mood" | "character" | "style" | "usage";

export type KaomojiPart = {
  id: string;
  category: PartCategory;
  // 插入用的字串，例如 "✧", "◕", "ﾉ"
  value: string;
  safe: boolean; // true = iOS/Android/Win 顯示穩定
  tags: string[];
};

export type CanvasState = {
  text: string;
  cursorPos: number;
  history: string[]; // 供 Undo 使用
};

export type PresetKaomoji = {
  id: string;
  text: string;
  category: PresetCategory;
  tags: string[];
  safe: boolean;
  addedAt: string; // 收錄日期，供首頁「最新」排序
  isTemplate?: boolean; // true 代表可當空白畫布 placeholder，且不列入最新
};
