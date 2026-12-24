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

// 把游標對齊最近的字素邊界
export const snapCursorToGrapheme = (text: string, cursorPos: number) => {
  const cursor = clampCursor(text, cursorPos);
  const boundaries = getGraphemeBoundaries(text);

  return boundaries.reduce((closest, boundary) =>
    Math.abs(boundary - cursor) < Math.abs(closest - cursor) ? boundary : closest,
  );
};

// 計算點擊位置落在畫布文字的哪個索引
const getOffsetWithin = (root: HTMLElement, node: Node, nodeOffset: number) => {
  if (node === root) {
    let offset = 0;
    const limit = Math.min(nodeOffset, root.childNodes.length);

    for (let index = 0; index < limit; index += 1) {
      offset += root.childNodes[index]?.textContent?.length ?? 0;
    }

    return offset;
  }

  let offset = 0;
  const walker = root.ownerDocument.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let current = walker.nextNode();

  while (current) {
    if (current === node) {
      return offset + nodeOffset;
    }

    offset += current.textContent?.length ?? 0;
    current = walker.nextNode();
  }

  if (root.contains(node)) {
    const preceding = root.ownerDocument.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let textOffset = 0;
    let textNode = preceding.nextNode();

    while (textNode) {
      if (node.compareDocumentPosition(textNode) & Node.DOCUMENT_POSITION_FOLLOWING) {
        return textOffset;
      }

      textOffset += textNode.textContent?.length ?? 0;
      textNode = preceding.nextNode();
    }

    return textOffset;
  }

  return root.textContent?.length ?? 0;
};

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

// 依水平座標找最接近的字素游標
const getCursorFromX = (container: HTMLElement, clientX: number, text: string) => {
  const boundaries = getGraphemeBoundaries(text);
  let closest = 0;
  let closestDistance = Number.POSITIVE_INFINITY;

  for (const boundary of boundaries) {
    const point = getDomPointForOffset(container, boundary);
    const range = container.ownerDocument.createRange();
    range.setStart(point.node, point.offset);
    range.collapse(true);
    const rect = range.getBoundingClientRect();
    const distance = Math.abs(rect.left - clientX);

    if (distance < closestDistance) {
      closest = boundary;
      closestDistance = distance;
    }
  }

  return closest;
};

// 依點擊座標換算畫布游標位置
export const getCursorFromPoint = (
  container: HTMLElement,
  clientX: number,
  clientY: number,
  text: string,
) => {
  const doc = container.ownerDocument;
  const bounds = getTextBounds(container);

  if (text && clientX <= bounds.left) {
    return 0;
  }

  if (text && clientX >= bounds.right) {
    return text.length;
  }

  let offset: number | null = null;
  let hitTextNode = false;

  if (typeof doc.caretRangeFromPoint === "function") {
    const range = doc.caretRangeFromPoint(clientX, clientY);

    if (range && container.contains(range.startContainer)) {
      hitTextNode = range.startContainer.nodeType === Node.TEXT_NODE;
      offset = getOffsetWithin(container, range.startContainer, range.startOffset);
    }
  } else {
    const caretDoc = doc as Document & {
      caretPositionFromPoint?: (
        x: number,
        y: number,
      ) => { offsetNode: Node; offset: number } | null;
    };
    const position = caretDoc.caretPositionFromPoint?.(clientX, clientY);

    if (position && container.contains(position.offsetNode)) {
      hitTextNode = position.offsetNode.nodeType === Node.TEXT_NODE;
      offset = getOffsetWithin(container, position.offsetNode, position.offset);
    }
  }

  if (!hitTextNode || offset === null) {
    return getCursorFromX(container, clientX, text);
  }

  return snapCursorToGrapheme(text, offset);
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

// 桌機畫布與桌機輔助畫布固定字級
export const CANVAS_FONT_CLASS = "text-3xl";

// 手機畫布與手機輔助畫布固定字級，與零件按鈕同為 14px，方便塞下較長內容
export const MOBILE_CANVAS_FONT_CLASS = "text-sm";

// 輔助畫布：手機 14px、桌機 30px
export const HELPER_CANVAS_FONT_CLASS = "text-sm md:text-3xl";

// 無空白顏文字必要時斷行，避免衝出畫布
export const CANVAS_WRAP_CLASS = "wrap-anywhere";
