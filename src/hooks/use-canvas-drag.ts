"use client";

// React
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

// Utils & Configs
import {
  DRAG_THRESHOLD_PX,
  type CanvasDragAxis,
  type CanvasDragPayload,
  type CanvasDragSession,
  type CanvasDropPreview,
} from "@/lib/canvas-drag";

type PressState = {
  payload: CanvasDragPayload;
  pointerId: number;
  startX: number;
  startY: number;
  axis: CanvasDragAxis;
  target: HTMLElement;
};

type UseCanvasDragOptions = {
  hitTest: (
    clientX: number,
    clientY: number,
    payload: CanvasDragPayload,
  ) => CanvasDropPreview | null;
  onDrop: (payload: CanvasDragPayload, preview: CanvasDropPreview) => void;
};

// 共用零件與托盤的拖移狀態
export const useCanvasDrag = (options: UseCanvasDragOptions) => {
  const [session, setSession] = useState<CanvasDragSession | null>(null);
  const pressRef = useRef<PressState | null>(null);
  const sessionRef = useRef<CanvasDragSession | null>(null);
  const suppressClickRef = useRef(false);
  const optionsRef = useRef(options);
  const suppressTimerRef = useRef<number | null>(null);
  const scrollLockRef = useRef<{
    htmlOverflow: string;
    bodyOverflow: string;
    bodyTouchAction: string;
  } | null>(null);

  // 讓全域事件讀到最新的落點判斷與放下處理
  useLayoutEffect(() => {
    optionsRef.current = options;
    sessionRef.current = session;
  });

  // 綁定可拖移來源的按下事件
  const bindSource = (payload: CanvasDragPayload, axis: CanvasDragAxis = "both") => ({
    onPointerDown: (event: ReactPointerEvent<HTMLElement>) => {
      if (event.button !== 0) {
        return;
      }

      pressRef.current = {
        payload,
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        axis,
        target: event.currentTarget,
      };
    },
  });

  // 拖移後略過隨之而來的 click
  const consumeClickSuppression = () => {
    if (!suppressClickRef.current) {
      return false;
    }

    suppressClickRef.current = false;

    if (suppressTimerRef.current !== null) {
      window.clearTimeout(suppressTimerRef.current);
      suppressTimerRef.current = null;
    }

    return true;
  };

  // 監聽全域指標移動、放開與 Esc
  useEffect(() => {
    // 拖移期間鎖住頁面捲動，避免目標位置被帶走
    const lockPageScroll = () => {
      if (scrollLockRef.current) {
        return;
      }

      scrollLockRef.current = {
        htmlOverflow: document.documentElement.style.overflow,
        bodyOverflow: document.body.style.overflow,
        bodyTouchAction: document.body.style.touchAction,
      };
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    };

    // 結束拖移後恢復原本捲動設定
    const unlockPageScroll = () => {
      const previous = scrollLockRef.current;

      if (!previous) {
        return;
      }

      document.documentElement.style.overflow = previous.htmlOverflow;
      document.body.style.overflow = previous.bodyOverflow;
      document.body.style.touchAction = previous.bodyTouchAction;
      scrollLockRef.current = null;
    };

    // 結束拖移並清掉暫存
    const resetDrag = () => {
      pressRef.current = null;
      sessionRef.current = null;
      unlockPageScroll();
      document.body.style.userSelect = "";
      setSession(null);

      if (suppressClickRef.current) {
        if (suppressTimerRef.current !== null) {
          window.clearTimeout(suppressTimerRef.current);
        }

        suppressTimerRef.current = window.setTimeout(() => {
          suppressClickRef.current = false;
          suppressTimerRef.current = null;
        }, 300);
      }
    };

    // 依目前座標更新浮層與落點預覽
    const updateSession = (clientX: number, clientY: number) => {
      const current = sessionRef.current;

      if (!current) {
        return;
      }

      const next = {
        ...current,
        x: clientX,
        y: clientY,
        preview: optionsRef.current.hitTest(clientX, clientY, current.payload),
      };
      sessionRef.current = next;
      setSession(next);
    };

    // 開始真正拖移
    const beginDrag = (press: PressState, clientX: number, clientY: number) => {
      suppressClickRef.current = true;
      document.body.style.userSelect = "none";
      lockPageScroll();

      try {
        press.target.setPointerCapture(press.pointerId);
      } catch {
        // 部分瀏覽器在指標已釋放時會拒絕 capture
      }

      const next: CanvasDragSession = {
        payload: press.payload,
        x: clientX,
        y: clientY,
        preview: optionsRef.current.hitTest(clientX, clientY, press.payload),
      };
      sessionRef.current = next;
      setSession(next);
    };

    // 判斷這次移動是否該交給捲動
    const shouldKeepScrolling = (press: PressState, dx: number, dy: number) => {
      if (press.axis !== "vertical") {
        return false;
      }

      return Math.abs(dx) > Math.abs(dy);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const press = pressRef.current;

      if (!press || event.pointerId !== press.pointerId) {
        return;
      }

      const dx = event.clientX - press.startX;
      const dy = event.clientY - press.startY;

      if (!sessionRef.current) {
        if (Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) {
          if (press.axis === "both" || Math.abs(dy) >= Math.abs(dx)) {
            event.preventDefault();
          }
          return;
        }

        if (shouldKeepScrolling(press, dx, dy)) {
          pressRef.current = null;
          return;
        }

        beginDrag(press, event.clientX, event.clientY);
      }

      event.preventDefault();
      updateSession(event.clientX, event.clientY);
    };

    // 觸控拖移時阻止頁面跟著捲動
    const handleTouchMove = (event: TouchEvent) => {
      if (!pressRef.current && !sessionRef.current) {
        return;
      }

      const press = pressRef.current;
      const touch = event.touches[0];

      if (press && touch && !sessionRef.current) {
        const dx = touch.clientX - press.startX;
        const dy = touch.clientY - press.startY;

        if (press.axis === "vertical" && Math.abs(dx) > Math.abs(dy)) {
          return;
        }
      }

      event.preventDefault();
    };

    const handlePointerUp = (event: PointerEvent) => {
      const press = pressRef.current;

      if (!press || event.pointerId !== press.pointerId) {
        return;
      }

      const current = sessionRef.current;

      if (current?.preview) {
        optionsRef.current.onDrop(current.payload, current.preview);
      }

      resetDrag();
    };

    const handlePointerCancel = (event: PointerEvent) => {
      const press = pressRef.current;

      if (!press || event.pointerId !== press.pointerId) {
        return;
      }

      resetDrag();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && sessionRef.current) {
        resetDrag();
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: false });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerCancel);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerCancel);
      window.removeEventListener("keydown", handleKeyDown);
      unlockPageScroll();
      if (suppressTimerRef.current !== null) {
        window.clearTimeout(suppressTimerRef.current);
      }
      document.body.style.userSelect = "";
    };
  }, []);

  return {
    session,
    bindSource,
    consumeClickSuppression,
    dragging: session !== null,
  };
};
