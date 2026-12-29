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

// 取得畫布文字本身的範圍，不含外側留白
const getTextBounds = (container: HTMLElement) => {
  const range = container.ownerDocument.createRange();
  range.selectNodeContents(container);
  return range.getBoundingClientRect();
};

// 把字元索引換成畫布裡的 DOM 位置
const getDomPointForOffset = (container: HTMLElement, offset: number) => {
  const walker = container.ownerDocument.createTreeWalker(container, NodeFilter.SHOW_TEXT);
  let remaining = offset;
  let current = walker.nextNode();

  while (current) {
    const length = current.textContent?.length ?? 0;

    if (remaining <= length) {
      return { node: current, offset: remaining };
    }

    remaining -= length;
    current = walker.nextNode();
  }

  return { node: container, offset: container.childNodes.length };
};

// 依量測畫布上的字素位置換算游標，不讀取上層預覽文字
export const getCursorFromPoint = (
  container: HTMLElement,
  clientX: number,
  clientY: number,
  text: string,
) => {
  if (!text) {
    return 0;
  }

  const bounds = getTextBounds(container);

  if (clientX <= bounds.left) {
    return 0;
  }

  if (clientX >= bounds.right) {
    return text.length;
  }

  const boundaries = getGraphemeBoundaries(text);
  let closest = 0;
  let closestScore = Number.POSITIVE_INFINITY;

  for (const boundary of boundaries) {
    const point = getDomPointForOffset(container, boundary);
    const range = container.ownerDocument.createRange();
    range.setStart(point.node, point.offset);
    range.collapse(true);
    const rect = range.getBoundingClientRect();
    const bottom = rect.bottom || rect.top + rect.height;
    const dy =
      clientY < rect.top ? rect.top - clientY : clientY > bottom ? clientY - bottom : 0;
    const dx = Math.abs(rect.left - clientX);
    const score = dy * 10000 + dx;

    if (score < closestScore) {
      closest = boundary;
      closestScore = score;
    }
  }

  return closest;
};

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

// 寫入 Undo 歷史，最多保留 30 步
export const pushHistory = (
  history: { text: string; cursorPos: number }[],
  snapshot: { text: string; cursorPos: number },
) => [...history, snapshot].slice(-HISTORY_LIMIT);

// 桌機畫布與桌機輔助畫布固定字級
export const CANVAS_FONT_CLASS = "text-3xl";

// 手機畫布與手機輔助畫布固定字級，與零件按鈕同為 14px，方便塞下較長內容
export const MOBILE_CANVAS_FONT_CLASS = "text-sm";

// 輔助畫布：手機 14px、桌機 30px
export const HELPER_CANVAS_FONT_CLASS = "text-sm md:text-3xl";

// 拖移中放大手機輔助畫布，方便看清插入位置
export const HELPER_CANVAS_DRAG_FONT_CLASS = "text-xl md:text-3xl";

// 無空白顏文字必要時斷行，避免衝出畫布
export const CANVAS_WRAP_CLASS = "wrap-anywhere";
