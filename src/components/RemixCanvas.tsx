"use client";

// React
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent,
  type PointerEvent,
} from "react";

// Third-party
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

// Components
import CopiedMark from "@/components/CopiedMark";
import SectionHeading from "@/components/SectionHeading";

// Icons
import {
  MdBackspace,
  MdKeyboardArrowLeft,
  MdKeyboardArrowRight,
  MdKeyboardDoubleArrowLeft,
  MdKeyboardDoubleArrowRight,
  MdUndo,
} from "react-icons/md";

// Utils & Configs
import {
  CANVAS_WRAP_CLASS,
  HELPER_CANVAS_FONT_CLASS,
  MOBILE_CANVAS_FONT_CLASS,
  clampCursor,
  deleteBeforeCursor,
  getCursorFromPoint,
  insertAtCursor,
  moveCursorByGrapheme,
  pushHistory,
} from "@/lib/canvas";
import { isPointInElement, type CanvasDropPreview } from "@/lib/canvas-drag";
import { copyText, pasteText } from "@/lib/clipboard";
import { SLIDE_TRANSITION } from "@/lib/motion";
import {
  STORAGE_KEYS,
  getStoredFlag,
  setStoredFlag,
  subscribeToStorage,
} from "@/lib/storage";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";
import type { KaomojiPart, PartCategory, PresetKaomoji } from "@/types/kaomoji";

export type RemixCanvasApi = {
  hitTest: (clientX: number, clientY: number) => number | null;
  applyPartDrop: (part: KaomojiPart, cursorPos: number) => void;
  applyTextDrop: (text: string, cursorPos: number) => void;
};

type DrawerTab = PartCategory | "template";

const DRAWER_TABS: DrawerTab[] = ["template", "frame", "eyes", "mouth", "arms", "decor"];
const CANVAS_ICON_BUTTON_CLASS =
  "inline-flex min-h-11 w-full items-center justify-center border border-neutral-400 md:w-11";
const COPIED_MS = 1600;
const DESKTOP_CANVAS_QUERY = "(min-width: 768px)";

// 訂閱瀏覽器上一頁／下一頁造成的網址變化
const subscribeToLocation = (onStoreChange: () => void) => {
  window.addEventListener("popstate", onStoreChange);
  return () => window.removeEventListener("popstate", onStoreChange);
};

// 讀取分享參數 ?k=
const getSharedKaomoji = () => new URLSearchParams(window.location.search).get("k");

// 伺服器端沒有網址參數
const getServerSharedKaomoji = () => null;

type CanvasSnapshot = {
  text: string;
  cursorPos: number;
};

type RemixCanvasProps = {
  dictionary: Dictionary;
  templates: PresetKaomoji[];
  parts: KaomojiPart[];
  saved?: boolean;
  dragActive?: boolean;
  dropPreview?: CanvasDropPreview | null;
  onCanvasTextChange?: (text: string) => void;
  onToggleSave?: (text: string) => void;
  onCopied?: (text: string) => void;
  onCanvasApiChange?: (api: RemixCanvasApi | null) => void;
  onPartPointerDown?: (part: KaomojiPart, label: string, event: PointerEvent<HTMLButtonElement>) => void;
  onTemplatePointerDown?: (text: string, event: PointerEvent<HTMLButtonElement>) => void;
  consumeDragClick?: () => boolean;
};

// 畫出畫布文字與游標或拖移插入線
const renderCanvasText = (
  text: string,
  cursorPos: number,
  placeholder: string,
  preview: CanvasDropPreview | null | undefined,
) => {
  const caretPos = preview ? preview.cursorPos : cursorPos;
  const caretClass = preview ? "kaopop-drop-caret" : "kaopop-caret";

  if (!text) {
    return (
      <>
        <span aria-hidden="true" className={caretClass} />
        <span className="text-neutral-400">{placeholder}</span>
      </>
    );
  }

  return (
    <>
      {text.slice(0, caretPos)}
      <span aria-hidden="true" className={caretClass} />
      {text.slice(caretPos)}
    </>
  );
};

// 雙軌混合工作台：模板、游標插入、複製與 URL 還原
const RemixCanvas = (props: RemixCanvasProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const pickerRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const dropBarRef = useRef<HTMLDivElement>(null);
  const helperContentRef = useRef<HTMLDivElement>(null);
  const canvasAnchorRef = useRef<HTMLDivElement>(null);
  const copiedTimerRef = useRef<number | null>(null);
  const pendingCursorRef = useRef<number | null>(null);
  const snapshotRef = useRef<CanvasSnapshot>({
    text: "",
    cursorPos: 0,
  });
  const textRef = useRef("");
  const apiRef = useRef<RemixCanvasApi>({
    hitTest: () => null,
    applyPartDrop: () => undefined,
    applyTextDrop: () => undefined,
  });

  const sharedFromUrl = useSyncExternalStore(
    subscribeToLocation,
    getSharedKaomoji,
    getServerSharedKaomoji,
  );
  const [edited, setEdited] = useState<CanvasSnapshot | null>(null);
  const [activeTab, setActiveTab] = useState<DrawerTab>("template");
  const [canvasPlaceholder, setCanvasPlaceholder] = useState(
    props.templates[0]?.text ?? props.dictionary.home.canvasPlaceholder,
  );
  const [history, setHistory] = useState<CanvasSnapshot[]>([]);
  const [copied, setCopied] = useState(false);
  const [typingMode, setTypingMode] = useState(false);
  const [canvasScrolledAway, setCanvasScrolledAway] = useState(false);
  const reduceMotion = useReducedMotion();
  const pinCanvas = useSyncExternalStore(
    subscribeToStorage,
    () => getStoredFlag(STORAGE_KEYS.pinCanvas, true),
    () => true,
  );

  const text = edited?.text ?? sharedFromUrl ?? "";
  const cursorPos = edited?.cursorPos ?? text.length;
  const visibleParts = props.parts.filter((part) => part.category === activeTab);
  const onCanvasTextChange = props.onCanvasTextChange;
  const onCanvasApiChange = props.onCanvasApiChange;
  const dropPreview = props.dropPreview ?? null;

  // 鍵盤輸入時避免工具列點擊讓畫布失焦
  const keepCanvasSelection = (event: MouseEvent<HTMLButtonElement>) => {
    if (typingMode || window.matchMedia(DESKTOP_CANVAS_QUERY).matches) {
      event.preventDefault();
    }
  };

  // 寫入畫布快照，並在提交後還原游標
  const commitSnapshot = (
    next: CanvasSnapshot,
    options?: { recordHistory?: boolean },
  ) => {
    if (options?.recordHistory !== false) {
      const previous = snapshotRef.current;
      setHistory((current) => pushHistory(current, previous));
    }

    snapshotRef.current = next;
    pendingCursorRef.current = next.cursorPos;
    setEdited(next);
  };

  // 短暫顯示複製成功
  const flashCopied = () => {
    if (copiedTimerRef.current) {
      window.clearTimeout(copiedTimerRef.current);
    }

    setCopied(true);
    copiedTimerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, COPIED_MS);
  };

  // 同步手動編輯與游標位置
  const handleCanvasChange = (value: string, nextCursor: number) => {
    const previous = snapshotRef.current;
    setHistory((current) => pushHistory(current, previous));
    const next = { text: value, cursorPos: clampCursor(value, nextCursor) };
    snapshotRef.current = next;
    setEdited(next);
  };

  // 點擊或選取時只更新游標，保留最新畫布文字
  const handleCanvasSelect = (nextCursor: number) => {
    setEdited((current) => {
      const currentText = current?.text ?? snapshotRef.current.text;
      const cursor = clampCursor(currentText, nextCursor);

      if (current && current.text === currentText && current.cursorPos === cursor) {
        return current;
      }

      const next = { text: currentText, cursorPos: cursor };
      snapshotRef.current = next;
      return next;
    });
  };

  // 複製目前畫布
  const handleCopy = async () => {
    const currentText = snapshotRef.current.text;
    const ok = await copyText(currentText);

    if (ok) {
      flashCopied();
      props.onCopied?.(currentText);
    }
  };

  // 切換目前畫布的收藏狀態
  const handleSave = () => {
    const currentText = snapshotRef.current.text;

    if (!currentText) {
      return;
    }

    props.onToggleSave?.(currentText);
  };

  // 清空畫布
  const handleClear = () => {
    commitSnapshot({ text: "", cursorPos: 0 });
  };

  // 把剪貼簿文字插入目前游標位置
  const handlePaste = async () => {
    const pasted = await pasteText();

    if (!pasted) {
      return;
    }

    const current = snapshotRef.current;
    commitSnapshot(insertAtCursor(current.text, current.cursorPos, pasted));
  };

  // 游標左移一個字素
  const handleCursorLeft = () => {
    const current = snapshotRef.current;
    const nextCursor = moveCursorByGrapheme(current.text, current.cursorPos, -1);
    commitSnapshot({ text: current.text, cursorPos: nextCursor }, { recordHistory: false });
  };

  // 游標右移一個字素
  const handleCursorRight = () => {
    const current = snapshotRef.current;
    const nextCursor = moveCursorByGrapheme(current.text, current.cursorPos, 1);
    commitSnapshot({ text: current.text, cursorPos: nextCursor }, { recordHistory: false });
  };

  // 游標跳到文字最前面
  const handleCursorStart = () => {
    const current = snapshotRef.current;
    commitSnapshot({ text: current.text, cursorPos: 0 }, { recordHistory: false });
  };

  // 游標跳到文字最後面
  const handleCursorEnd = () => {
    const current = snapshotRef.current;
    commitSnapshot(
      { text: current.text, cursorPos: current.text.length },
      { recordHistory: false },
    );
  };

  // 刪除游標前一個字素
  const handleBackspace = () => {
    const current = snapshotRef.current;
    commitSnapshot(deleteBeforeCursor(current.text, current.cursorPos));
  };

  // 復原上一步
  const handleUndo = () => {
    const previous = history[history.length - 1];

    if (!previous) {
      return;
    }

    setHistory((current) => current.slice(0, -1));
    snapshotRef.current = previous;
    pendingCursorRef.current = previous.cursorPos;
    setEdited(previous);
  };

  // 點選畫布時只移動游標，不叫出系統鍵盤
  const handlePickerPointer = (event: PointerEvent<HTMLDivElement>) => {
    const picker = pickerRef.current;

    if (!picker) {
      return;
    }

    handleCanvasSelect(getCursorFromPoint(picker, event.clientX, event.clientY, text));
  };

  // 開啟系統鍵盤，供手動輸入
  const handleStartTyping = () => {
    pendingCursorRef.current = snapshotRef.current.cursorPos;
    setTypingMode(true);
  };

  // 關閉系統鍵盤，回到點選畫布
  const handleStopTyping = () => {
    textareaRef.current?.blur();
    setTypingMode(false);
  };

  // 把零件插入目前游標位置
  const handlePartClick = (part: KaomojiPart) => {
    if (props.consumeDragClick?.()) {
      return;
    }

    const current = snapshotRef.current;
    commitSnapshot(insertAtCursor(current.text, current.cursorPos, part.value));
  };

  // 依拖移落點插入零件
  const applyPartDrop = (part: KaomojiPart, nextCursor: number) => {
    const current = snapshotRef.current;
    commitSnapshot(insertAtCursor(current.text, nextCursor, part.value));
  };

  // 把托盤、模板或探索牆文字插入拖移落點
  const applyTextDrop = (value: string, nextCursor: number) => {
    const current = snapshotRef.current;
    commitSnapshot(insertAtCursor(current.text, nextCursor, value));
  };

  // 短按模板不放入畫布，只接受拖曳
  const handleTemplateClick = () => {
    props.consumeDragClick?.();
  };

  // 判斷座標是否落在畫布，並換算字素游標
  const hitTest = (clientX: number, clientY: number) => {
    const currentText = textRef.current;
    const dropBar = dropBarRef.current;
    const picker = pickerRef.current;
    const measure = measureRef.current;
    const textarea = textareaRef.current;
    const pickerVisible = !!picker && getComputedStyle(picker).display !== "none";

    if (dropBar && isPointInElement(dropBar, clientX, clientY)) {
      const helperContent = helperContentRef.current ?? dropBar;
      return getCursorFromPoint(helperContent, clientX, clientY, currentText);
    }

    if (pickerVisible && picker && isPointInElement(picker, clientX, clientY)) {
      return getCursorFromPoint(picker, clientX, clientY, currentText);
    }

    if (
      textarea &&
      measure &&
      getComputedStyle(textarea).display !== "none" &&
      isPointInElement(textarea, clientX, clientY)
    ) {
      return getCursorFromPoint(measure, clientX, clientY, currentText);
    }

    return null;
  };

  // 讓事件處理讀到最新畫布快照與拖放方法
  useLayoutEffect(() => {
    snapshotRef.current = { text, cursorPos };
    textRef.current = text;
    apiRef.current = {
      hitTest,
      applyPartDrop,
      applyTextDrop,
    };
  });

  // 把畫布拖放能力交給首頁工作室
  useLayoutEffect(() => {
    onCanvasApiChange?.({
      hitTest: (clientX, clientY) => apiRef.current.hitTest(clientX, clientY),
      applyPartDrop: (part, cursorPos) => apiRef.current.applyPartDrop(part, cursorPos),
      applyTextDrop: (value, cursorPos) => apiRef.current.applyTextDrop(value, cursorPos),
    });

    return () => onCanvasApiChange?.(null);
  }, [onCanvasApiChange]);

  // 把最新畫布文字同步給首頁工作室
  useEffect(() => {
    onCanvasTextChange?.(text);
  }, [onCanvasTextChange, text]);

  // 空白畫布從模板中隨機挑一個當 placeholder
  useEffect(() => {
    if (props.templates.length === 0) {
      setCanvasPlaceholder(props.dictionary.home.canvasPlaceholder);
      return;
    }

    const index = Math.floor(Math.random() * props.templates.length);
    setCanvasPlaceholder(
      props.templates[index]?.text ?? props.dictionary.home.canvasPlaceholder,
    );
  }, [props.dictionary.home.canvasPlaceholder, props.templates]);

  // 依內容與可視寬度調整桌機畫布高度，避免空白列或裁切
  useLayoutEffect(() => {
    const textarea = textareaRef.current;

    if (!textarea) {
      return;
    }

    // 畫布實際顯示時才重算高度
    const resizeCanvas = () => {
      if (textarea.getClientRects().length === 0) {
        return;
      }

      textarea.style.height = "auto";
      // border-box 要把邊框算回去，避免重算後高度變矮
      const borderY = textarea.offsetHeight - textarea.clientHeight;
      textarea.style.height = `${textarea.scrollHeight + borderY}px`;
    };

    resizeCanvas();

    const media = window.matchMedia(DESKTOP_CANVAS_QUERY);
    window.addEventListener("resize", resizeCanvas);
    media.addEventListener("change", resizeCanvas);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      media.removeEventListener("change", resizeCanvas);
    };
  }, [text, typingMode]);

  // 畫面提交後再同步焦點與游標，避免舊文字覆寫新狀態
  useLayoutEffect(() => {
    if (pendingCursorRef.current === null) {
      return;
    }

    const textarea = textareaRef.current;
    const nextCursor = pendingCursorRef.current;
    pendingCursorRef.current = null;

    if (!textarea || !(typingMode || window.matchMedia(DESKTOP_CANVAS_QUERY).matches)) {
      return;
    }

    textarea.focus({ preventScroll: true });
    textarea.setSelectionRange(nextCursor, nextCursor);
  }, [cursorPos, text, typingMode]);

  // 畫布捲出畫面上方時，顯示固定的輔助畫布
  useEffect(() => {
    const anchor = canvasAnchorRef.current;

    if (!anchor) {
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setCanvasScrolledAway(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });

    observer.observe(anchor);

    return () => observer.disconnect();
  }, []);

  // 切換往下捲動時是否固定輔助畫布
  const handleTogglePin = () => {
    if (props.dragActive) {
      return;
    }

    setStoredFlag(STORAGE_KEYS.pinCanvas, !pinCanvas);
  };

  // 卸載時清掉提示計時器
  useEffect(
    () => () => {
      if (copiedTimerRef.current) {
        window.clearTimeout(copiedTimerRef.current);
      }
    },
    [],
  );

  const canvasWrapClass = CANVAS_WRAP_CLASS;
  const showHelper = Boolean(props.dragActive) || (pinCanvas && canvasScrolledAway);
  const canvasBody = renderCanvasText(
    text,
    cursorPos,
    canvasPlaceholder,
    dropPreview,
  );

  return (
    <section id="remix-canvas" className="border border-neutral-300 bg-white p-4">
      <AnimatePresence>
        {showHelper ? (
          <motion.div
            key="helper-canvas"
            ref={dropBarRef}
            data-drop-canvas=""
            initial={reduceMotion ? false : { y: "-100%" }}
            animate={{ y: 0 }}
            exit={reduceMotion ? undefined : { y: "-100%" }}
            transition={reduceMotion ? { duration: 0 } : SLIDE_TRANSITION}
            className={`fixed inset-x-0 top-0 z-30 border-b bg-white ${
              dropPreview ? "border-neutral-900" : "border-neutral-300"
            }`}
          >
            <div className="mx-auto flex max-w-5xl flex-col gap-1 px-3 py-2 md:flex-row md:items-start md:gap-3 md:px-4 md:py-3">
              <button
                type="button"
                onClick={handleTogglePin}
                disabled={Boolean(props.dragActive)}
                className="ml-auto min-h-11 shrink-0 border border-neutral-400 px-3 text-sm disabled:cursor-not-allowed disabled:opacity-50 md:order-2 md:ml-0"
              >
                {props.dictionary.canvas.unpinCanvas}
              </button>
              <div
                ref={helperContentRef}
                aria-hidden="true"
                className={`flex min-h-28 max-h-64 w-full min-w-0 items-center overflow-y-auto text-center md:order-1 md:block md:min-h-0 md:max-h-40 md:flex-1 ${HELPER_CANVAS_FONT_CLASS} ${canvasWrapClass}`}
              >
                <div className="w-full">{canvasBody}</div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <SectionHeading
        as="h1"
        title={props.dictionary.home.canvasTitle}
        hint={props.dictionary.home.canvasHint}
        helpLabel={props.dictionary.help.open}
      />

      <div className="mt-4 flex flex-col items-end gap-2 md:flex-row md:flex-wrap md:justify-end">
        <button
          type="button"
          onMouseDown={keepCanvasSelection}
          onClick={handleTogglePin}
          aria-pressed={pinCanvas}
          className={`min-h-11 border px-3 md:order-last ${
            pinCanvas
              ? "border-neutral-900 bg-neutral-900 text-white"
              : "border-neutral-400"
          }`}
        >
          {props.dictionary.canvas.pinCanvas}
        </button>
        <div className="flex justify-end gap-2 md:contents">
          <button
            type="button"
            onMouseDown={keepCanvasSelection}
            onClick={handleCopy}
            className={`inline-flex min-h-11 min-w-11 items-center justify-center border px-3 ${
              copied
                ? "border-neutral-900 bg-neutral-900 text-white"
                : "border-neutral-400"
            }`}
          >
            {copied ? (
              <CopiedMark show label={props.dictionary.home.wallCopied} />
            ) : (
              props.dictionary.canvas.copy
            )}
          </button>
          <button
            type="button"
            onMouseDown={keepCanvasSelection}
            onClick={handleSave}
            className={`min-h-11 min-w-11 border px-3 ${
              props.saved
                ? "border-neutral-900 bg-neutral-900 text-white"
                : "border-neutral-400"
            }`}
          >
            {props.saved ? props.dictionary.canvas.saved : props.dictionary.canvas.save}
          </button>
          <button
            type="button"
            onMouseDown={keepCanvasSelection}
            onClick={handleClear}
            className="min-h-11 min-w-11 border border-neutral-400 px-3"
          >
            {props.dictionary.canvas.clear}
          </button>
        </div>
      </div>

      <div ref={canvasAnchorRef} className="mt-4">
      <div
        ref={pickerRef}
        role="textbox"
        tabIndex={0}
        aria-label={props.dictionary.home.canvasTitle}
        onPointerDown={handlePickerPointer}
        className={`w-full cursor-text border px-4 py-3 text-center md:hidden ${
          typingMode ? "hidden" : ""
        } ${MOBILE_CANVAS_FONT_CLASS} ${canvasWrapClass} ${
          dropPreview ? "border-neutral-900" : "border-neutral-300"
        }`}
      >
        {canvasBody}
      </div>

      <div className={`relative ${typingMode ? "block" : "hidden md:block"}`}>
        <textarea
          ref={textareaRef}
          value={text}
          rows={1}
          aria-label={props.dictionary.home.canvasTitle}
          placeholder={canvasPlaceholder}
          onChange={(event) =>
            handleCanvasChange(event.target.value, event.target.selectionStart)
          }
          onSelect={(event) => handleCanvasSelect(event.currentTarget.selectionStart)}
          onBlur={() => {
            if (!window.matchMedia(DESKTOP_CANVAS_QUERY).matches) {
              setTypingMode(false);
            }
          }}
          className={`kaopop-canvas-input block w-full resize-none overflow-hidden border px-4 py-3 text-center outline-none focus-visible:border-neutral-900 ${MOBILE_CANVAS_FONT_CLASS} ${canvasWrapClass} md:text-3xl ${
            dropPreview ? "border-neutral-900" : "border-neutral-300"
          } ${props.dragActive ? "text-transparent" : ""}`}
        />
        <div
          ref={measureRef}
          aria-hidden="true"
          className={`absolute inset-0 overflow-hidden border px-4 py-3 text-center ${MOBILE_CANVAS_FONT_CLASS} ${canvasWrapClass} md:text-3xl ${
            props.dragActive
              ? `bg-white ${dropPreview ? "border-neutral-900" : "border-neutral-300"}`
              : "pointer-events-none border-transparent text-transparent"
          }`}
        >
          {props.dragActive
            ? canvasBody
            : text || canvasPlaceholder}
        </div>
      </div>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-2 md:flex md:flex-wrap md:justify-center">
        <button
          type="button"
          aria-label={props.dictionary.canvas.cursorStart}
          onMouseDown={keepCanvasSelection}
          onClick={handleCursorStart}
          className={CANVAS_ICON_BUTTON_CLASS}
        >
          <MdKeyboardDoubleArrowLeft aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label={props.dictionary.canvas.cursorLeft}
          onMouseDown={keepCanvasSelection}
          onClick={handleCursorLeft}
          className={CANVAS_ICON_BUTTON_CLASS}
        >
          <MdKeyboardArrowLeft aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label={props.dictionary.canvas.cursorRight}
          onMouseDown={keepCanvasSelection}
          onClick={handleCursorRight}
          className={CANVAS_ICON_BUTTON_CLASS}
        >
          <MdKeyboardArrowRight aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label={props.dictionary.canvas.cursorEnd}
          onMouseDown={keepCanvasSelection}
          onClick={handleCursorEnd}
          className={CANVAS_ICON_BUTTON_CLASS}
        >
          <MdKeyboardDoubleArrowRight aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label={props.dictionary.canvas.backspace}
          onMouseDown={keepCanvasSelection}
          onClick={handleBackspace}
          className={CANVAS_ICON_BUTTON_CLASS}
        >
          <MdBackspace aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label={props.dictionary.canvas.undo}
          onMouseDown={keepCanvasSelection}
          onClick={handleUndo}
          className={CANVAS_ICON_BUTTON_CLASS}
        >
          <MdUndo aria-hidden="true" />
        </button>
        <button
          type="button"
          onMouseDown={keepCanvasSelection}
          onClick={typingMode ? handleStopTyping : handleStartTyping}
          className={`min-h-11 whitespace-nowrap border px-1 text-xs md:hidden ${
            typingMode
              ? "border-neutral-900 bg-neutral-900 text-white"
              : "border-neutral-400"
          }`}
        >
          {typingMode
            ? props.dictionary.canvas.keyboardDone
            : props.dictionary.canvas.keyboard}
        </button>
        <button
          type="button"
          onMouseDown={keepCanvasSelection}
          onClick={handlePaste}
          className="min-h-11 min-w-11 whitespace-nowrap border border-neutral-400 px-1 text-xs md:px-3 md:text-sm"
        >
          {props.dictionary.canvas.paste}
        </button>
      </div>

      <div className="mt-4 grid w-full grid-cols-[repeat(auto-fill,minmax(3rem,max-content))] justify-center gap-2 md:flex md:flex-wrap md:justify-start">
        {DRAWER_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onMouseDown={keepCanvasSelection}
            onClick={() => setActiveTab(tab)}
            className={`inline-flex min-h-11 min-w-11 items-center border px-3 text-sm ${
              activeTab === tab
                ? "border-neutral-900 bg-neutral-900 text-white"
                : "border-neutral-300"
            }`}
          >
            {props.dictionary.canvas.tabs[tab]}
          </button>
        ))}
      </div>
      <div
        className={
          activeTab === "template"
            ? "mt-3 flex w-full flex-wrap justify-center gap-2 md:justify-start"
            : "mt-3 grid w-full grid-cols-[repeat(auto-fill,minmax(2.75rem,max-content))] justify-center gap-2 md:flex md:flex-wrap md:justify-start"
        }
      >
        {activeTab === "template"
          ? props.templates.map((template) => (
              <button
                key={template.id}
                type="button"
                onMouseDown={keepCanvasSelection}
                onPointerDown={(event) =>
                  props.onTemplatePointerDown?.(template.text, event)
                }
                onClick={handleTemplateClick}
                title={template.safe ? undefined : props.dictionary.canvas.unsafeHint}
                className={`kaopop-drag-source relative inline-flex w-[calc(50%-0.25rem)] min-h-11 items-center justify-center border border-neutral-300 px-3 py-2 text-center text-sm md:w-auto ${CANVAS_WRAP_CLASS}`}
              >
                {template.text}
                {template.safe ? null : (
                  <span
                    aria-hidden="true"
                    className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-neutral-500"
                  />
                )}
              </button>
            ))
          : visibleParts.map((part) => (
              <button
                key={part.id}
                type="button"
                onMouseDown={keepCanvasSelection}
                onPointerDown={(event) =>
                  props.onPartPointerDown?.(part, part.value, event)
                }
                onClick={() => handlePartClick(part)}
                title={part.safe ? undefined : props.dictionary.canvas.unsafeHint}
                className="kaopop-drag-source relative inline-flex min-h-11 min-w-11 items-center justify-center border border-neutral-300 px-3 text-sm"
              >
                {part.value}
                {part.safe ? null : (
                  <span
                    aria-hidden="true"
                    className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-neutral-500"
                  />
                )}
              </button>
            ))}
      </div>
    </section>
  );
};

export default RemixCanvas;
