// Utils & Configs
import {
  PHONE,
  SAFARI_BAR_H,
  SCREEN_HOLE,
  STATUS_BAR_H,
  type Point,
} from "./layout";

export const SCREEN = {
  left: PHONE.left + SCREEN_HOLE.left,
  top: PHONE.top + SCREEN_HOLE.top + STATUS_BAR_H,
  width: SCREEN_HOLE.width,
  height: SCREEN_HOLE.height - STATUS_BAR_H - SAFARI_BAR_H,
} as const;

export const PAGE_W = 393;
export const PAGE_SCALE = SCREEN.width / PAGE_W;
export const PAGE_H = SCREEN.height / PAGE_SCALE;

export const PLACEHOLDER = "(´▽`)";
export const KAOMOJI_A = "(つ˶˘ ³˘)つ♡";
export const KAOMOJI_B = "(´∀`)♡(´∀`)";
export const STEP_MIX = KAOMOJI_A + KAOMOJI_B;
export const STEP_DELETED = KAOMOJI_A + "(´∀`)(´∀`)";
export const STEP_EQUALS = KAOMOJI_A + "(´∀`)＝(´∀`)";
export const STEP_BLUSH_1 = KAOMOJI_A + "(⸝⸝ ´∀`)＝(´∀`)";
export const STEP_BLUSH_2 = KAOMOJI_A + "(⸝⸝ ´∀`⸝⸝ )＝(´∀`)";
export const STEP_STAR_1 = KAOMOJI_A + "(⸝⸝ ´∀`⸝⸝ )＝(※ ´∀`)";
export const STEP_STAR_2 = KAOMOJI_A + "(⸝⸝ ´∀`⸝⸝ )＝(※ ´∀`※)";
export const STEP_ARM = KAOMOJI_A + "(⸝⸝ ´∀`⸝⸝ )＝(※ ´∀`※) ノ";
export const STEP_FLOWER = KAOMOJI_A + "(⸝⸝ ´∀`⸝⸝ )＝(※ ´∀`※) ノ❀";
export const STEP_SPARK = "(つ˶˘ ³˘)つ*:・ﾟ♡(⸝⸝ ´∀`⸝⸝ )＝(※ ´∀`※) ノ❀";
export const FINAL_KAOMOJI =
  "(つ˶˘ ³˘)つ˚｡*:・ﾟ♡(⸝⸝ ´∀`⸝⸝ )＝(※ ´∀`※) ノ❀";

export const PART_EQUALS = "＝";
export const PART_CHEEK = "⸝⸝";
export const PART_CHEEK_INSERT = "⸝⸝ ";
export const PART_STAR = "※";
export const PART_STAR_INSERT = "※ ";
export const PART_ARM = "ノ";
export const PART_ARM_INSERT = " ノ";
export const PART_FLOWER = "❀";
export const PART_SPARK = "*:・ﾟ";
export const PART_RING = "˚｡";

export const COUPLE_HEART_INDEX = STEP_MIX.indexOf("♡", KAOMOJI_A.length);
export const BLUSH_CURSOR_1 = STEP_EQUALS.indexOf("(", KAOMOJI_A.length) + 1;
export const BLUSH_CURSOR_2 = STEP_BLUSH_1.indexOf(")", KAOMOJI_A.length);
export const STAR_CURSOR_1 = STEP_BLUSH_2.indexOf("(", STEP_BLUSH_2.indexOf("＝")) + 1;
export const STAR_CURSOR_2 = STEP_STAR_1.lastIndexOf(")");
export const ARM_CURSOR = STEP_STAR_2.length;
export const FLOWER_CURSOR = STEP_ARM.length;
export const SPARK_INDEX = STEP_FLOWER.indexOf("♡");
export const RING_INDEX = STEP_SPARK.indexOf(PART_SPARK);

export type LabTab = "frame" | "cheeks" | "arms" | "decor" | "symbol";

export const LATEST_CARDS = [
  KAOMOJI_A,
  KAOMOJI_B,
  "☆(つ˶ˆᗜˆ˵)つ☆",
  "(つ˶ᵔ ᵕ ᵔ˶)つノ",
  "꒰(つ˶ᵔ ᵕ ᵔ˶)つ꒱",
  "ฅ(=^・^=)ฅ",
  "(つ˶˃ ᵕ ˂˶)つ☆",
  "♡(˶ˆᗜˆ˵)♡",
] as const;

export const FRAME_PARTS = [
  { value: "(", safe: true },
  { value: ")", safe: true },
  { value: "（", safe: true },
  { value: "）", safe: true },
  { value: "[", safe: true },
  { value: "]", safe: true },
  { value: "{", safe: true },
  { value: "}", safe: true },
  { value: "「", safe: true },
  { value: "」", safe: true },
  { value: "『", safe: true },
  { value: "』", safe: true },
  { value: "【", safe: true },
  { value: "】", safe: true },
  { value: "〔", safe: true },
  { value: "〕", safe: true },
  { value: "〈", safe: true },
  { value: "〉", safe: true },
] as const;

export const CHEEK_PARTS = [
  { value: "⁄", safe: true },
  { value: "⁄ ⁄", safe: true },
  { value: "///", safe: true },
  { value: "｀", safe: true },
  { value: "｀ ｀", safe: true },
  { value: "〃", safe: true },
  { value: "〃 〃", safe: true },
  { value: "˶", safe: false },
  { value: "˶ ˶", safe: false },
  { value: "⸝", safe: false },
  { value: "⸝⸝", safe: false },
  { value: "⸝ ⸝", safe: false },
  { value: "ˎˊ", safe: false },
  { value: "ˏˋ", safe: false },
  { value: "⁎", safe: false },
  { value: "∗", safe: false },
  { value: "灬", safe: true },
  { value: "՞", safe: false },
] as const;

export const ARM_PARTS = [
  { value: "ヽ", safe: true },
  { value: "ﾉ", safe: true },
  { value: "ノ", safe: true },
  { value: "＼", safe: true },
  { value: "／", safe: true },
  { value: "\\", safe: true },
  { value: "/", safe: true },
  { value: "っ", safe: true },
  { value: "づ", safe: true },
  { value: "凸", safe: true },
  { value: "ง", safe: false },
  { value: "╮", safe: false },
  { value: "╭", safe: false },
  { value: "┐", safe: false },
  { value: "┌", safe: false },
  { value: "乁", safe: false },
  { value: "ㄏ", safe: false },
  { value: "╯", safe: false },
] as const;

export const DECOR_PARTS = [
  { value: "☆", safe: true },
  { value: "★", safe: true },
  { value: "♡", safe: true },
  { value: "♪", safe: true },
  { value: "｡", safe: true },
  { value: "ﾟ", safe: true },
  { value: "˚｡", safe: false },
  { value: "*:・ﾟ", safe: true },
  { value: "~", safe: true },
  { value: "✧", safe: false },
  { value: "✿", safe: false },
  { value: "❀", safe: false },
  { value: "⋆｡", safe: false },
  { value: "♡♡", safe: true },
  { value: "✧˖", safe: false },
  { value: "♥", safe: false },
  { value: "✦", safe: false },
  { value: "✩", safe: false },
] as const;

export const SYMBOL_PARTS = [
  { value: "※", safe: true },
  { value: "。", safe: true },
  { value: "、", safe: true },
  { value: "，", safe: true },
  { value: "．", safe: true },
  { value: "：", safe: true },
  { value: "；", safe: true },
  { value: "〜", safe: true },
  { value: "～", safe: true },
  { value: "＊", safe: true },
  { value: "＋", safe: true },
  { value: "＝", safe: true },
  { value: "＃", safe: true },
  { value: "＠", safe: true },
  { value: "＆", safe: true },
  { value: "†", safe: false },
  { value: "○", safe: true },
  { value: "●", safe: true },
  { value: "◇", safe: true },
] as const;

export const PARTS_BY_TAB = {
  frame: FRAME_PARTS,
  cheeks: CHEEK_PARTS,
  arms: ARM_PARTS,
  decor: DECOR_PARTS,
  symbol: SYMBOL_PARTS,
} as const;

// 與 MobileHome 共用的版面尺寸，手指座標依這組數字對位
export const UI = {
  headerH: 89,
  mainPadX: 16,
  mainPadY: 24,
  sectionGap: 24,
  labPad: 16,
  titleH: 44,
  pinH: 36,
  copyH: 36,
  canvasH: 48,
  iconH: 44,
  tabH: 44,
  partH: 44,
  gap: 8,
  helperPadX: 12,
  helperPadY: 8,
  helperCanvasH: 112,
  helperDragCanvasH: 160,
} as const;

const LAB_TOP = UI.headerH + UI.mainPadY;
const LAB_INNER_LEFT = UI.mainPadX + UI.labPad;
const LAB_INNER_W = PAGE_W - LAB_INNER_LEFT * 2;

export const LAB_H =
  UI.labPad +
  UI.titleH +
  16 +
  UI.pinH +
  8 +
  UI.copyH +
  16 +
  UI.canvasH +
  12 +
  UI.iconH +
  UI.gap +
  UI.iconH +
  16 +
  UI.tabH +
  UI.gap +
  UI.tabH +
  12 +
  UI.partH * 3 +
  UI.gap * 2 +
  UI.labPad;

export const TRAY_H = UI.labPad + UI.titleH + 16 + 76 + UI.labPad;

export const LATEST_TOP = LAB_TOP + LAB_H + UI.sectionGap + TRAY_H + UI.sectionGap;
export const PARTS_TOP =
  LAB_TOP +
  UI.labPad +
  UI.titleH +
  16 +
  UI.pinH +
  8 +
  UI.copyH +
  16 +
  UI.canvasH +
  12 +
  UI.iconH +
  UI.gap +
  UI.iconH +
  16 +
  UI.tabH +
  UI.gap +
  UI.tabH +
  12;

export const HELPER_H =
  UI.helperPadY +
  UI.copyH +
  8 +
  UI.copyH +
  8 +
  UI.helperCanvasH +
  8 +
  UI.iconH +
  8 +
  UI.iconH +
  10;

export const SCROLL_LATEST = Math.round(LATEST_TOP + 78 - (HELPER_H + 86));
export const HELPER_SHOW_AT = 96;

const PART_GRID_W = UI.partH * 6 + UI.gap * 5;
const PART_GRID_LEFT = LAB_INNER_LEFT + (LAB_INNER_W - PART_GRID_W) / 2;
const CARD_INNER_LEFT = UI.mainPadX + UI.labPad;
const CARD_GAP = 12;
const CARD_W = (PAGE_W - CARD_INNER_LEFT * 2 - CARD_GAP) / 2;
const CARD_Y = LATEST_TOP + UI.labPad + UI.titleH + 16 + 28;

// 把頁面邏輯座標換成 1080x1920 上的點
export const pagePoint = (x: number, y: number, scrollY = 0): Point => ({
  x: SCREEN.left + x * PAGE_SCALE,
  y: SCREEN.top + (y - scrollY) * PAGE_SCALE,
});

// 輔助實驗台固定在手機螢幕上，不跟著頁面捲動
export const screenPoint = (x: number, y: number): Point => pagePoint(x, y, 0);

export const CANVAS_PAGE: Point = {
  x: PAGE_W / 2,
  y: LAB_TOP + UI.labPad + UI.titleH + 16 + UI.pinH + 8 + UI.copyH + 16 + UI.canvasH / 2,
};
export const COPY_PAGE: Point = {
  x: PAGE_W - UI.mainPadX - UI.labPad - 44 * 2 - 8 * 2 - 22,
  y: LAB_TOP + UI.labPad + UI.titleH + 16 + UI.pinH + 8 + UI.copyH / 2,
};
export const LAB_FOCUS: Point = {
  x: PAGE_W / 2,
  y: LAB_TOP + LAB_H / 2,
};
const CARD_TEXT_TOP = LATEST_TOP + UI.labPad + UI.titleH + 16;
export const CARD_A_PAGE: Point = {
  x: CARD_INNER_LEFT + CARD_W / 2,
  y: CARD_TEXT_TOP + 22,
};
export const CARD_A_FONT = 14;
export const INTRO_FONT = 92;
export const OVERLAY_CENTER: Point = { x: 538, y: 956 };
export const CARD_A_TEXT_PAGE: Point = {
  x: CARD_A_PAGE.x + 0.16,
  y: CARD_A_PAGE.y + 5.48,
};
export const MATCH_SCALE = INTRO_FONT / (CARD_A_FONT * PAGE_SCALE);
export const CARD_B_PAGE: Point = {
  x: CARD_INNER_LEFT + CARD_W + CARD_GAP + CARD_W / 2,
  y: CARD_Y,
};
export const HELPER_DROP: Point = {
  x: PAGE_W / 2,
  y: UI.helperPadY + UI.helperDragCanvasH / 2,
};
export const HELPER_BACK: Point = {
  x: UI.helperPadX + 52,
  y: UI.helperPadY + UI.copyH / 2,
};

const tabPoint = (row: 0 | 1, index: number): Point => ({
  x: LAB_INNER_LEFT + 22 + index * (44 + UI.gap),
  y:
    LAB_TOP +
    UI.labPad +
    UI.titleH +
    16 +
    UI.pinH +
    8 +
    UI.copyH +
    16 +
    UI.canvasH +
    12 +
    UI.iconH +
    UI.gap +
    UI.iconH +
    16 +
    (row === 0 ? UI.tabH / 2 : UI.tabH + UI.gap + UI.tabH / 2),
});

export const CHEEK_TAB_PAGE = tabPoint(0, 3);
export const DECOR_TAB_PAGE = tabPoint(1, 0);
export const SYMBOL_TAB_PAGE = tabPoint(1, 2);

// 回到頂部後再微調，讓零件列完整露在畫面內
export const SCROLL_EDIT = Math.max(
  0,
  Math.round(PARTS_TOP + UI.partH * 3 + UI.gap * 2 + UI.labPad - PAGE_H + 16),
);
export const SCROLL_UPPER = SCROLL_EDIT + 36;

export const partIndex = (tab: LabTab, value: string) =>
  PARTS_BY_TAB[tab].findIndex((part) => part.value === value);

export const partPoint = (index: number): Point => {
  const col = index % 6;
  const row = Math.floor(index / 6);

  return {
    x: PART_GRID_LEFT + col * (UI.partH + UI.gap) + UI.partH / 2,
    y: PARTS_TOP + row * (UI.partH + UI.gap) + UI.partH / 2,
  };
};

// 長混搭字在畫布上縮小，避免擠出手機畫面
export const canvasFontSize = (text: string, dragging: boolean) => {
  const length = text.length;

  if (dragging) {
    if (length > 34) {
      return 13;
    }

    if (length > 22) {
      return 16;
    }

    return 20;
  }

  if (length > 34) {
    return 11;
  }

  if (length > 22) {
    return 12;
  }

  return 14;
};
