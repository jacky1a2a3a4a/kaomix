const HISTORY_LIMIT = 30;

// 取出字素邊界，讓游標一次移動一個可見字元
export const getGraphemeBoundaries = (text: string) => {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segments = [
      ...new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text),
    ];

    return [0, ...segments.map((segment) => segment.index + segment.segment.length)];
  }

  const boundaries = [0];
  let offset = 0;

  for (const char of Array.from(text)) {
    offset += char.length;
    boundaries.push(offset);
  }

  return boundaries;
};

// 把游標限制在文字範圍內
export const clampCursor = (text: string, cursorPos: number) =>
  Math.max(0, Math.min(cursorPos, text.length));

// 依方向移動一個字素
export const moveCursorByGrapheme = (
  text: string,
  cursorPos: number,
  direction: -1 | 1,
) => {
  const boundaries = getGraphemeBoundaries(text);
  const current = clampCursor(text, cursorPos);

  if (direction < 0) {
    const previous = [...boundaries].reverse().find((boundary) => boundary < current);
    return previous ?? 0;
  }

  const next = boundaries.find((boundary) => boundary > current);
  return next ?? text.length;
};

// 在游標處插入字串
export const insertAtCursor = (text: string, cursorPos: number, value: string) => {
  const cursor = clampCursor(text, cursorPos);

  return {
    text: `${text.slice(0, cursor)}${value}${text.slice(cursor)}`,
    cursorPos: cursor + value.length,
  };
};

// 刪除游標前一個字素
export const deleteBeforeCursor = (text: string, cursorPos: number) => {
  const cursor = clampCursor(text, cursorPos);

  if (cursor === 0) {
    return { text, cursorPos: 0 };
  }

  const previous = moveCursorByGrapheme(text, cursor, -1);

  return {
    text: `${text.slice(0, previous)}${text.slice(cursor)}`,
    cursorPos: previous,
  };
};

// 用左右字元包覆目前畫布
export const wrapCanvas = (
  text: string,
  cursorPos: number,
  wrap: { left: string; right: string },
) => ({
  text: `${wrap.left}${text}${wrap.right}`,
  cursorPos: clampCursor(text, cursorPos) + wrap.left.length,
});

// 寫入 Undo 歷史，最多保留 30 步
export const pushHistory = (
  history: { text: string; cursorPos: number }[],
  snapshot: { text: string; cursorPos: number },
) => [...history, snapshot].slice(-HISTORY_LIMIT);

// 依文字長度決定畫布字級，避免爆版
export const getCanvasFontClass = (text: string) => {
  if (text.length > 28) {
    return "text-lg";
  }

  if (text.length > 18) {
    return "text-2xl";
  }

  return "text-3xl";
};
