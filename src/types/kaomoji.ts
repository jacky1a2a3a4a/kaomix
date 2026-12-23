export type Locale = "en" | "zh-tw" | "ja" | "es";

export type PartCategory = "frame" | "eyes" | "mouth" | "arms" | "decor";

export type InsertMode = "single" | "symmetric";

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
  // 單邊插入用的字串，例如 "✧", "◕", "ﾉ"
  value: string;
  // 可選：當處於「對稱模式」時，用來包覆畫布的左右字元，例如 left: "ヽ(", right: ")ﾉ"
  wrap?: {
    left: string;
    right: string;
  };
  safe: boolean; // true = iOS/Android/Win 顯示穩定
  tags: string[];
};

export type CanvasState = {
  text: string;
  cursorPos: number;
  insertMode: InsertMode;
  history: string[]; // 供 Undo 使用
};

export type PresetKaomoji = {
  id: string;
  text: string;
  category: PresetCategory;
  safe: boolean;
  isTemplate?: boolean; // true 代表可出現在工作台上方的「快速模板列」
};
