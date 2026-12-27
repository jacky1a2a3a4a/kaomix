// Types
import type { PresetKaomoji } from "@/types/kaomoji";

const SIMILAR_LIMIT = 16;
const IGNORED_GRAPHEMES = new Set([" ", "(", ")", "（", "）", "[", "]"]);

type FeatureId =
  | "cat"
  | "animal"
  | "heart"
  | "cry"
  | "table"
  | "shrug"
  | "cheer"
  | "star"
  | "music"
  | "angry"
  | "hug"
  | "jirai"
  | "festival"
  | "frame"
  | "shy"
  | "surprised"
  | "sleepy"
  | "coquette";

// 判斷文字是否包含任一特徵片段
const hasAny = (text: string, parts: string[]) =>
  parts.some((part) => text.includes(part));

// 取出顏文字的可見特徵，供跨分類關聯
const getFeatures = (preset: PresetKaomoji) => {
  const text = preset.text;
  const features = new Set<FeatureId>();

  if (
    preset.category === "cat" ||
    hasAny(text, ["=^", "^・", "^ω", "^‥", "^▽", "ฅ", "ェ", "ω^"])
  ) {
    features.add("cat");
  }

  if (
    preset.category === "animal" ||
    hasAny(text, ["ʕ", "ᴥ", "∪･", "U・", "U^", "(エ)"])
  ) {
    features.add("animal");
  }

  if (preset.category === "love" || preset.category === "couple" || hasAny(text, ["♡", "♥", "❤"])) {
    features.add("heart");
  }

  if (
    preset.category === "sad" ||
    hasAny(text, ["T_T", "ToT", ";_;", "；", "﹏", "д", "._.", "つω", "ノ﹏"])
  ) {
    features.add("cry");
  }

  if (hasAny(text, ["┻━┻", "ノ彡"])) {
    features.add("table");
  }

  if (
    preset.category === "shrug" ||
    hasAny(text, ["¯\\", "╮(", "┐(", "乁("])
  ) {
    features.add("shrug");
  }

  if (hasAny(text, ["ヽ", "ノ", "＼", "／", "ﾉ", "ง"])) {
    features.add("cheer");
  }

  if (hasAny(text, ["★", "☆", "✧", "✩"])) {
    features.add("star");
  }

  if (text.includes("♪")) {
    features.add("music");
  }

  if (
    preset.category === "angry" ||
    hasAny(text, ["｀", "皿", "益", "╬", "Д", "ε", "へ", "¬_¬"])
  ) {
    features.add("angry");
  }

  if (
    preset.category === "hug" ||
    preset.tags.includes("hug") ||
    hasAny(text, ["(つ", "⊃", "つω", "つ≧", "ʕっ"])
  ) {
    features.add("hug");
  }

  if (
    preset.category === "shy" ||
    preset.tags.includes("shy") ||
    hasAny(text, ["⁄ ⁄", "〃", "*/ω", "•́‿•̀"])
  ) {
    features.add("shy");
  }

  if (
    preset.category === "surprised" ||
    preset.tags.includes("surprised") ||
    hasAny(text, ["゜o゜", "°o°", "⊙_⊙", "□°", "ロ"])
  ) {
    features.add("surprised");
  }

  if (
    preset.category === "sleepy" ||
    preset.tags.includes("sleepy") ||
    hasAny(text, ["zzZ", "˘ω˘", "－ω－", "ᴗ͈"])
  ) {
    features.add("sleepy");
  }

  if (
    preset.category === "coquette" ||
    preset.tags.includes("coquette") ||
    hasAny(text, ["୨୧", "ʚ", "ɞ", "❀", "✿"])
  ) {
    features.add("coquette");
  }

  if (
    preset.category === "jirai" ||
    hasAny(text, ["✞", "✟", "✝", "♡̶", "╥﹏╥"])
  ) {
    features.add("jirai");
  }

  if (
    preset.category === "festival" ||
    hasAny(text, ["🎂", "🎁", "🎄", "🎉", "🎍", "☃"])
  ) {
    features.add("festival");
  }

  if (preset.category === "frame" || text.includes("___")) {
    features.add("frame");
  }

  return features;
};

// 取出用於重疊比對的字素
const getComparableGraphemes = (text: string) => {
  const graphemes =
    typeof Intl !== "undefined" && "Segmenter" in Intl
      ? [...new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text)].map(
          (segment) => segment.segment,
        )
      : Array.from(text);

  return new Set(graphemes.filter((grapheme) => !IGNORED_GRAPHEMES.has(grapheme)));
};

// 計算兩筆顏文字的相似分數
const scoreSimilarity = (source: PresetKaomoji, candidate: PresetKaomoji) => {
  let score = 0;

  if (source.category === candidate.category) {
    score += 8;
  }

  const sourceFeatures = getFeatures(source);
  const candidateFeatures = getFeatures(candidate);

  for (const feature of sourceFeatures) {
    if (candidateFeatures.has(feature)) {
      score += 5;
    }
  }

  const sourceGraphemes = getComparableGraphemes(source.text);
  const candidateGraphemes = getComparableGraphemes(candidate.text);
  let overlap = 0;

  for (const grapheme of sourceGraphemes) {
    if (candidateGraphemes.has(grapheme)) {
      overlap += 1;
    }
  }

  score += overlap;

  const lengthGap = Math.abs(source.text.length - candidate.text.length);
  score += Math.max(0, 4 - Math.floor(lengthGap / 2));

  return score;
};

// 依相似分數取出關聯顏文字，不含來源本身
export const getSimilarPresets = (
  presets: PresetKaomoji[],
  source: PresetKaomoji,
  limit = SIMILAR_LIMIT,
) =>
  presets
    .filter((preset) => preset.id !== source.id)
    .map((preset) => ({
      preset,
      score: scoreSimilarity(source, preset),
    }))
    .filter((item) => item.score > 0)
    .sort((left, right) => right.score - left.score || left.preset.id.localeCompare(right.preset.id))
    .slice(0, limit)
    .map((item) => item.preset);
