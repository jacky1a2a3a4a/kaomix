"use client";

// React
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent,
} from "react";

// Utils & Configs
import {
  clampCursor,
  deleteBeforeCursor,
  getCanvasFontClass,
  insertAtCursor,
  moveCursorByGrapheme,
  pushHistory,
  wrapCanvas,
} from "@/lib/canvas";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";
import type { InsertMode, KaomojiPart, PartCategory, PresetKaomoji } from "@/types/kaomoji";

const PART_TABS: PartCategory[] = ["frame", "eyes", "mouth", "arms", "decor"];
const COPIED_MS = 1600;

// 訂閱瀏覽器上一頁／下一頁造成的網址變化
const subscribeToLocation = (onStoreChange: () => void) => {
  window.addEventListener("popstate", onStoreChange);
  return () => window.removeEventListener("popstate", onStoreChange);
};

// 讀取分享參數 ?k=
const getSharedKaomoji = () => new URLSearchParams(window.location.search).get("k");

// 伺服器端沒有網址參數
const getServerSharedKaomoji = () => null;

// 從候選池抽出一組顏文字
const pickRandomText = (pool: string[], fallback: string) => {
  if (pool.length === 0) {
    return fallback;
  }

  const values = new Uint32Array(1);
  crypto.getRandomValues(values);
  return pool[values[0] % pool.length] ?? fallback;
};

type CanvasSnapshot = {
  text: string;
  cursorPos: number;
};

type RemixCanvasProps = {
  dictionary: Dictionary;
  templates: PresetKaomoji[];
  parts: KaomojiPart[];
  shufflePool: string[];
  defaultText: string;
};

// 雙軌混合工作台：模板、游標插入、複製與 URL 還原
const RemixCanvas = (props: RemixCanvasProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const copiedTimerRef = useRef<number | null>(null);
  const pendingCursorRef = useRef<number | null>(null);
  const snapshotRef = useRef<CanvasSnapshot>({
    text: props.defaultText,
    cursorPos: props.defaultText.length,
  });

  const sharedFromUrl = useSyncExternalStore(
    subscribeToLocation,
    getSharedKaomoji,
    getServerSharedKaomoji,
  );
  const [edited, setEdited] = useState<CanvasSnapshot | null>(null);
  const [insertMode, setInsertMode] = useState<InsertMode>("single");
  const [activeTab, setActiveTab] = useState<PartCategory>("frame");
  const [history, setHistory] = useState<CanvasSnapshot[]>([]);
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);

  const text = edited?.text ?? sharedFromUrl ?? props.defaultText;
  const cursorPos = edited?.cursorPos ?? text.length;
  const visibleParts = props.parts.filter((part) => part.category === activeTab);
  snapshotRef.current = { text, cursorPos };

  // 避免工具列點擊時畫布失焦，選取範圍被重設
  const keepCanvasSelection = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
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

  // 短暫顯示複製或分享成功
  const flashStatus = (kind: "copy" | "share") => {
    if (copiedTimerRef.current) {
      window.clearTimeout(copiedTimerRef.current);
    }

    setCopied(kind === "copy");
    setShared(kind === "share");
    copiedTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      setShared(false);
    }, COPIED_MS);
  };

  // 複製文字到剪貼簿
  const copyText = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      return false;
    }
  };

  // 點擊模板直接替換起手式
  const handleTemplateClick = (template: PresetKaomoji) => {
    commitSnapshot({ text: template.text, cursorPos: template.text.length });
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
    const ok = await copyText(snapshotRef.current.text);

    if (ok) {
      flashStatus("copy");
    }
  };

  // 從預設池隨機換一組顏文字
  const handleShuffle = () => {
    const nextText = pickRandomText(props.shufflePool, props.defaultText);
    commitSnapshot({ text: nextText, cursorPos: nextText.length });
  };

  // 產生帶 ?k= 的分享連結並複製
  const handleShare = async () => {
    const currentText = snapshotRef.current.text;
    const url = new URL(window.location.href);
    url.searchParams.set("k", currentText);
    window.history.replaceState(null, "", url);
    const ok = await copyText(url.toString());

    if (ok) {
      flashStatus("share");
    }
  };

  // 清空畫布
  const handleClear = () => {
    commitSnapshot({ text: "", cursorPos: 0 });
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

  // 依單邊或對稱模式插入零件
  const handlePartClick = (part: KaomojiPart) => {
    const current = snapshotRef.current;

    if (insertMode === "symmetric" && part.wrap) {
      commitSnapshot(wrapCanvas(current.text, current.cursorPos, part.wrap));
      return;
    }

    commitSnapshot(insertAtCursor(current.text, current.cursorPos, part.value));
  };

  // 畫面提交後再同步焦點與游標，避免舊文字覆寫新狀態
  useLayoutEffect(() => {
    if (pendingCursorRef.current === null) {
      return;
    }

    const textarea = textareaRef.current;
    const nextCursor = pendingCursorRef.current;
    pendingCursorRef.current = null;

    if (!textarea) {
      return;
    }

    textarea.focus();
    textarea.setSelectionRange(nextCursor, nextCursor);
  }, [text, cursorPos]);

  // 卸載時清掉提示計時器
  useEffect(
    () => () => {
      if (copiedTimerRef.current) {
        window.clearTimeout(copiedTimerRef.current);
      }
    },
    [],
  );

  return (
    <section className="border border-neutral-300 bg-white p-4">
      <h1 className="text-xl font-semibold">{props.dictionary.home.canvasTitle}</h1>
      <p className="mt-2 text-sm text-neutral-600">{props.dictionary.home.canvasHint}</p>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
        {props.templates.map((template) => (
          <button
            key={template.id}
            type="button"
            onMouseDown={keepCanvasSelection}
            onClick={() => handleTemplateClick(template)}
            className="inline-flex min-h-11 shrink-0 items-center border border-neutral-300 px-3 text-sm"
          >
            {template.text}
          </button>
        ))}
      </div>

      <textarea
        ref={textareaRef}
        value={text}
        rows={2}
        aria-label={props.dictionary.home.canvasTitle}
        placeholder={props.dictionary.home.canvasPlaceholder}
        onChange={(event) =>
          handleCanvasChange(event.target.value, event.target.selectionStart)
        }
        onSelect={(event) => handleCanvasSelect(event.currentTarget.selectionStart)}
        className={`mt-4 w-full resize-none border border-neutral-300 p-4 text-center ${getCanvasFontClass(text)}`}
      />

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onMouseDown={keepCanvasSelection}
          onClick={handleCopy}
          className="min-h-11 min-w-11 border border-neutral-400 px-3"
        >
          {copied ? props.dictionary.canvas.copied : props.dictionary.canvas.copy}
        </button>
        <button
          type="button"
          onMouseDown={keepCanvasSelection}
          className="min-h-11 min-w-11 border border-neutral-400 px-3"
        >
          {props.dictionary.canvas.save}
        </button>
        <button
          type="button"
          onMouseDown={keepCanvasSelection}
          onClick={handleShuffle}
          className="min-h-11 min-w-11 border border-neutral-400 px-3"
        >
          {props.dictionary.canvas.shuffle}
        </button>
        <button
          type="button"
          onMouseDown={keepCanvasSelection}
          onClick={handleShare}
          className="min-h-11 min-w-11 border border-neutral-400 px-3"
        >
          {shared ? props.dictionary.canvas.copied : props.dictionary.canvas.share}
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

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onMouseDown={keepCanvasSelection}
          onClick={handleCursorLeft}
          className="min-h-11 min-w-11 border border-neutral-400 px-3"
        >
          {props.dictionary.canvas.cursorLeft}
        </button>
        <button
          type="button"
          onMouseDown={keepCanvasSelection}
          onClick={handleCursorRight}
          className="min-h-11 min-w-11 border border-neutral-400 px-3"
        >
          {props.dictionary.canvas.cursorRight}
        </button>
        <button
          type="button"
          onMouseDown={keepCanvasSelection}
          onClick={handleBackspace}
          className="min-h-11 min-w-11 border border-neutral-400 px-3"
        >
          {props.dictionary.canvas.backspace}
        </button>
        <button
          type="button"
          onMouseDown={keepCanvasSelection}
          onClick={handleUndo}
          className="min-h-11 min-w-11 border border-neutral-400 px-3"
        >
          {props.dictionary.canvas.undo}
        </button>
        <button
          type="button"
          onMouseDown={keepCanvasSelection}
          onClick={() => setInsertMode("single")}
          className={`min-h-11 border px-3 ${
            insertMode === "single"
              ? "border-neutral-900 bg-neutral-900 text-white"
              : "border-neutral-400"
          }`}
        >
          {props.dictionary.canvas.insertSingle}
        </button>
        <button
          type="button"
          onMouseDown={keepCanvasSelection}
          onClick={() => setInsertMode("symmetric")}
          className={`min-h-11 border px-3 ${
            insertMode === "symmetric"
              ? "border-neutral-900 bg-neutral-900 text-white"
              : "border-neutral-400"
          }`}
        >
          {props.dictionary.canvas.insertSymmetric}
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {PART_TABS.map((tab) => (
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
      <div className="mt-3 flex flex-wrap gap-2">
        {visibleParts.map((part) => {
          const label =
            insertMode === "symmetric" && part.wrap
              ? `${part.wrap.left} ${part.wrap.right}`
              : part.value;

          return (
            <button
              key={part.id}
              type="button"
              onMouseDown={keepCanvasSelection}
              onClick={() => handlePartClick(part)}
              title={part.safe ? undefined : props.dictionary.canvas.unsafeHint}
              className="relative inline-flex min-h-11 min-w-11 items-center justify-center border border-neutral-300 px-3 text-sm"
            >
              {label}
              {part.safe ? null : (
                <span
                  aria-hidden="true"
                  className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-neutral-500"
                />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default RemixCanvas;
