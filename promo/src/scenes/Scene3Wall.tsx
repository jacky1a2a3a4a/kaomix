// Remotion
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Utils & Configs
import { FINAL_KAOMOJI } from "../mobile-layout";
import { WALL_KAOMOJI } from "../parts";
import { COLORS, FONT_KAOMOJI, snapSpring } from "../theme";

const FRAME_W = 1080;
const FRAME_H = 1920;
const OVERFLOW = 96;
const GAP_X = 14;
const GAP_Y = 16;
const CENTER_X = 540;
const CENTER_Y = 960;
const CENTER_FONT = 28;
const CARD_FONT = 26;
const TEXT_PAD_X = 18;
const TEXT_PAD_Y = 14;
const BORDER = "1px solid #d4d4d4";
const OTHERS_START = 44;
const OTHERS_END = 104;
export const WALL_FADE_START = 164;

type WallCard = {
  text: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fontSize: number;
  delay: number;
  isCenter: boolean;
};

// 固定亂數，讓每次預覽的卡片順序與位置一致
const createRandom = (seed: number) => {
  let value = seed;

  return () => {
    value |= 0;
    value = (value + 0x6d2b79f5) | 0;
    let t = Math.imul(value ^ (value >>> 15), 1 | value);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

// 依字元估算顏文字寬度，讓卡片跟著文字收合
const estimateTextWidth = (text: string, fontSize: number) => {
  let width = 0;

  for (const char of text) {
    const code = char.codePointAt(0) ?? 0;
    width += code <= 0x7f ? fontSize * 0.58 : fontSize * 0.94;
  }

  return width;
};

// 卡片寬度跟著顏文字走，並加上內距
const getCardSize = (text: string, fontSize: number) => {
  const textWidth = estimateTextWidth(text, fontSize);
  const width = Math.ceil(textWidth + TEXT_PAD_X * 2);
  const height = TEXT_PAD_Y * 2 + Math.ceil(fontSize * 1.35);

  return { width, height };
};

// 把顏文字洗成固定亂序
const shuffleTexts = (items: string[], random: () => number) => {
  const next = [...items];

  for (let index = next.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    const current = next[index];
    next[index] = next[swap];
    next[swap] = current;
  }

  return next;
};

// 把出現順序洗成固定亂序
const shuffleIndexes = (length: number, random: () => number) => {
  const next = Array.from({ length }, (_, index) => index);

  for (let index = next.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    const current = next[index];
    next[index] = next[swap];
    next[swap] = current;
  }

  return next;
};

// 依字數決定卡片字級
const getCardFontSize = (text: string) => {
  if (text.length > 22) {
    return 20;
  }

  if (text.length > 14) {
    return 23;
  }

  return CARD_FONT;
};

// 出現節奏由慢到快
const getAppearDelay = (order: number, total: number) => {
  const progress = total <= 1 ? 1 : order / (total - 1);
  const eased = 1 - (1 - progress) ** 3;

  return OTHERS_START + eased * (OTHERS_END - OTHERS_START);
};

// 中央完成稿先定位，其餘卡片用同一套間距鋪滿並允許超出畫面
const buildWallCards = (): WallCard[] => {
  const random = createRandom(20261230);
  const centerSize = getCardSize(FINAL_KAOMOJI, CENTER_FONT);
  const centerLeft = CENTER_X - centerSize.width / 2;
  const centerRight = centerLeft + centerSize.width;
  const pool = shuffleTexts(
    WALL_KAOMOJI.filter((text) => text !== FINAL_KAOMOJI),
    random,
  );
  const others: Omit<WallCard, "delay">[] = [];
  let cursor = 0;
  let y = -OVERFLOW;
  let centerY = CENTER_Y - centerSize.height / 2;
  let placedCenter = false;

  const nextCard = () => {
    const text = pool[cursor % pool.length];
    const fontSize = getCardFontSize(text);
    cursor += 1;

    return { text, fontSize, size: getCardSize(text, fontSize) };
  };

  // 主卡片左側若塞不下目前這張，改拿寬度合適的卡片補上
  const takeFittingCard = (maxWidth: number) => {
    for (let offset = 0; offset < pool.length; offset += 1) {
      const text = pool[(cursor + offset) % pool.length];
      const fontSize = getCardFontSize(text);
      const size = getCardSize(text, fontSize);

      if (size.width <= maxWidth) {
        cursor += offset + 1;
        return { text, fontSize, size };
      }
    }

    return null;
  };

  const pushCard = (
    card: { text: string; fontSize: number; size: { width: number; height: number } },
    x: number,
    rowY: number,
  ) => {
    others.push({
      text: card.text,
      x,
      y: rowY,
      width: card.size.width,
      height: card.size.height,
      fontSize: card.fontSize,
      isCenter: false,
    });
  };

  while (y < FRAME_H + OVERFLOW) {
    const rowHitsCenter =
      !placedCenter && y + centerSize.height / 2 + GAP_Y >= CENTER_Y;
    const rowY = y;
    let x = -OVERFLOW - random() * 48;
    let rowHeight = rowHitsCenter ? centerSize.height : 0;

    if (rowHitsCenter) {
      centerY = rowY;
      placedCenter = true;
    }

    while (x < FRAME_W + OVERFLOW) {
      if (rowHitsCenter && x + GAP_X > centerLeft && x < centerRight + GAP_X) {
        x = centerRight + GAP_X;
        continue;
      }

      if (rowHitsCenter && x < centerLeft) {
        const maxWidth = centerLeft - GAP_X - x;
        const fitting = maxWidth > 0 ? takeFittingCard(maxWidth) : null;

        if (!fitting) {
          x = centerRight + GAP_X;
          continue;
        }

        pushCard(fitting, x, rowY);
        x += fitting.size.width + GAP_X;
        rowHeight = Math.max(rowHeight, fitting.size.height);
        continue;
      }

      const card = nextCard();
      pushCard(card, x, rowY);
      x += card.size.width + GAP_X;
      rowHeight = Math.max(rowHeight, card.size.height);
    }

    y = rowY + Math.max(rowHeight, 72) + GAP_Y;
  }

  const cards: WallCard[] = [
    {
      text: FINAL_KAOMOJI,
      x: centerLeft,
      y: centerY,
      width: centerSize.width,
      height: centerSize.height,
      fontSize: CENTER_FONT,
      delay: 0,
      isCenter: true,
    },
  ];
  const appearOrder = shuffleIndexes(others.length, random);

  appearOrder.forEach((cardIndex, order) => {
    cards.push({
      ...others[cardIndex],
      delay: getAppearDelay(order, appearOrder.length),
    });
  });

  return cards;
};

const WALL_CARDS = buildWallCards();
const WALL_POP_COUNT = 11;

// 從其餘卡片的出現幀均勻抽出若干下，避免 160 張卡同時爆音
const pickSpreadFrames = (frames: number[], count: number) => {
  const sorted = [...frames].sort((left, right) => left - right);

  if (sorted.length <= count) {
    return sorted.map((frame) => Math.round(frame));
  }

  const picked: number[] = [];

  for (let index = 0; index < count; index += 1) {
    const pickIndex = Math.round((index * (sorted.length - 1)) / (count - 1));
    picked.push(Math.round(sorted[pickIndex]));
  }

  return [...new Set(picked)];
};

// 中央完成稿必播，其餘卡片抽稀後給音軌使用
export const WALL_POP_FRAMES = [
  0,
  ...pickSpreadFrames(
    WALL_CARDS.filter((card) => !card.isCenter).map((card) => card.delay),
    WALL_POP_COUNT,
  ),
];

// Scene 3：完成稿先在中央出現，其餘顏文字卡再亂數鋪滿畫面後淡出
const Scene3Wall = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fade = interpolate(frame, [WALL_FADE_START, 188], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ opacity: fade }}>
      {WALL_CARDS.map((card) => {
        const pop = snapSpring(frame, fps, card.delay);

        return (
          <div
            key={`${card.text}-${card.x}-${card.y}`}
            style={{
              position: "absolute",
              left: card.x,
              top: card.y,
              width: "max-content",
              minWidth: card.width,
              background: COLORS.card,
              border: BORDER,
              borderRadius: 0,
              boxSizing: "border-box",
              overflow: "hidden",
              zIndex: card.isCenter ? 2 : 1,
              opacity: pop,
              transform: `scale(${interpolate(pop, [0, 1], [0.72, 1])})`,
              transformOrigin: "center center",
            }}
          >
            <div
              style={{
                minHeight: 44,
                padding: `${TEXT_PAD_Y}px ${TEXT_PAD_X}px`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_KAOMOJI,
                fontSize: card.fontSize,
                color: COLORS.text,
                whiteSpace: "nowrap",
              }}
            >
              {card.text}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export default Scene3Wall;
