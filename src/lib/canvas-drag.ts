// Types
import type { KaomojiPart } from "@/types/kaomoji";

export const DRAG_THRESHOLD_PX = 8;

export type CanvasDragPayload =
  | { kind: "part"; part: KaomojiPart; label: string }
  | { kind: "tray"; text: string; label: string };

export type CanvasDropPreview = {
  cursorPos: number;
  wrap: boolean;
};

export type CanvasDragSession = {
  payload: CanvasDragPayload;
  x: number;
  y: number;
  preview: CanvasDropPreview | null;
};

export type CanvasDragAxis = "both" | "vertical";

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
