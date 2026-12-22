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
  // 若為 frame/arms 需包含占位符 {{face}}，例如 "ヽ({{face}})ﾉ" 或 "({{face}})"
  value: string;
  safe: boolean; // true = iOS/Android/Win 顯示穩定
  tags: string[];
};

export type BuilderState = {
  frameId: string;
  eyesId: string;
  mouthId: string;
  armsId: string;
  decorLeft?: string;
  decorRight?: string;
};

export type PresetKaomoji = {
  id: string;
  text: string;
  category: PresetCategory;
  safe: boolean;
  parts?: Partial<BuilderState>;
};
