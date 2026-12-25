export type Locale = "en" | "zh-tw" | "ja" | "es";

export type PartCategory = "frame" | "eyes" | "mouth" | "arms" | "decor";

export type PresetCategory =
  | "happy"
  | "sad"
  | "angry"
  | "cat"
  | "love"
  | "shrug"
  | "couple";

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
  safe: boolean;
  isTemplate?: boolean; // true 代表可出現在零件區的「模板」分頁
};
