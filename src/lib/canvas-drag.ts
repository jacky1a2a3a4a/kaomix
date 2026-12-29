// Utils & Configs
import type { DiscoveryOrigin } from "@/lib/analytics";

// Types
import type { KaomojiPart } from "@/types/kaomoji";

export const DRAG_THRESHOLD_PX = 8;
export const DRAG_HOLD_MS = 280;
export const TOUCH_DROP_OFFSET_PX = 64;

export type CanvasDragPayload =
  | { kind: "part"; part: KaomojiPart; label: string }
  | { kind: "tray"; text: string; label: string }
  | {
      kind: "wall";
      text: string;
      label: string;
      origin: DiscoveryOrigin | "home_directory";
    };

export type CanvasDropPreview = {
  cursorPos: number;
};

export type CanvasDragSession = {
  payload: CanvasDragPayload;
  pointerType: string;
  x: number;
  y: number;
  preview: CanvasDropPreview | null;
};

export type CanvasDragAxis = "both" | "vertical";

export type CanvasDragBindOptions = {
  axis?: CanvasDragAxis;
  holdOnTouch?: boolean;
};

export type CanvasDropPoint = {
  x: number;
  y: number;
};

// 觸控與觸控筆要把落點熱點移到手指上方，避免被指腹遮住
export const isOffsetPointer = (pointerType: string) =>
  pointerType === "touch" || pointerType === "pen";

// 依指標種類算出真正用來對位的熱點
export const getDragHotspot = (
  clientX: number,
  clientY: number,
  pointerType: string,
): CanvasDropPoint => {
  if (!isOffsetPointer(pointerType)) {
    return { x: clientX, y: clientY };
  }

  return {
    x: clientX,
    y: clientY - TOUCH_DROP_OFFSET_PX,
  };
};

// 判斷指標是否落在元素矩形內
export const isPointInElement = (
  element: HTMLElement | null,
  clientX: number,
  clientY: number,
) => {
  if (!element) {
    return false;
  }

  const rect = element.getBoundingClientRect();
  return (
    clientX >= rect.left &&
    clientX <= rect.right &&
    clientY >= rect.top &&
    clientY <= rect.bottom
  );
};

// 把熱點收進投放區；手指在區內時仍可投放
export const resolveDropHitPoint = (
  element: HTMLElement | null,
  fingerX: number,
  fingerY: number,
  hotspotX: number,
  hotspotY: number,
  mode: "finger" | "hotspot",
): CanvasDropPoint | null => {
  if (!element) {
    return null;
  }

  const rect = element.getBoundingClientRect();
  const fingerInside = isPointInElement(element, fingerX, fingerY);
  const hotspotInside = isPointInElement(element, hotspotX, hotspotY);

  if (mode === "finger" && !fingerInside) {
    return null;
  }

  if (mode === "hotspot" && !hotspotInside) {
    return null;
  }

  if (hotspotInside) {
    return { x: hotspotX, y: hotspotY };
  }

  return {
    x: Math.min(Math.max(hotspotX, rect.left + 1), rect.right - 1),
    y: Math.min(Math.max(hotspotY, rect.top + 1), rect.bottom - 1),
  };
};
