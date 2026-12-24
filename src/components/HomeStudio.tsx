"use client";

// React
import { useCallback, useRef, useState, type PointerEvent } from "react";

// Components
import AdSlot from "@/components/AdSlot";
import CanvasDropLayer from "@/components/CanvasDropLayer";
import DiscoveryWall from "@/components/DiscoveryWall";
import RemixCanvas, { type RemixCanvasApi } from "@/components/RemixCanvas";
import StagingTray from "@/components/StagingTray";

// Hooks
import { useCanvasDrag } from "@/hooks/use-canvas-drag";
import { useStoredList } from "@/hooks/use-stored-list";

// Utils & Configs
import type { CanvasDragPayload, CanvasDropPreview } from "@/lib/canvas-drag";
import {
  prependUnique,
  RECENT_LIMIT,
  STORAGE_KEYS,
  TRAY_LIMIT,
  toggleStoredValue,
} from "@/lib/storage";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";
import type { KaomojiPart, Locale, PresetKaomoji } from "@/types/kaomoji";

type HomeStudioProps = {
  locale: Locale;
  dictionary: Dictionary;
  templates: PresetKaomoji[];
  parts: KaomojiPart[];
  presets: PresetKaomoji[];
  defaultText: string;
};

// 首頁工作室：串起工作台、托盤、主牆與 localStorage
const HomeStudio = (props: HomeStudioProps) => {
  const [tray, setTray] = useStoredList(STORAGE_KEYS.tray);
  const [favorites, setFavorites] = useStoredList(STORAGE_KEYS.favorites);
  const [recent, setRecent] = useStoredList(STORAGE_KEYS.recent);
  const canvasApiRef = useRef<RemixCanvasApi | null>(null);
  const [canvasText, setCanvasText] = useState(props.defaultText);

  // 寫入最近使用
  const rememberRecent = (text: string) => {
    if (!text) {
      return;
    }

    setRecent(prependUnique(recent, text, RECENT_LIMIT));
  };

  // 把顏文字加入托盤最前方
  const handleAddToTray = (text: string) => {
    setTray(prependUnique(tray, text, TRAY_LIMIT));
  };

  // 清空托盤
  const handleClearTray = () => {
    setTray([]);
  };

  // 切換目前畫布的收藏狀態
  const handleToggleSave = (text: string) => {
    if (!text) {
      return;
    }

    setFavorites(toggleStoredValue(favorites, text));
    rememberRecent(text);
  };

  // 記住畫布拖放 API
  const handleCanvasApiChange = useCallback((api: RemixCanvasApi | null) => {
    canvasApiRef.current = api;
  }, []);

  // 依座標判斷拖移落點與是否為對稱包覆
  const hitTestDrop = (
    clientX: number,
    clientY: number,
    payload: CanvasDragPayload,
  ): CanvasDropPreview | null => {
    const api = canvasApiRef.current;
    const cursorPos = api?.hitTest(clientX, clientY);

    if (cursorPos === null || cursorPos === undefined) {
      return null;
    }

    return {
      cursorPos,
      wrap:
        payload.kind === "part" &&
        api?.getInsertMode() === "symmetric" &&
        !!payload.part.wrap,
    };
  };

  // 把拖移結果寫入畫布
  const handleCanvasDrop = (payload: CanvasDragPayload, preview: CanvasDropPreview) => {
    const api = canvasApiRef.current;

    if (!api) {
      return;
    }

    if (payload.kind === "part") {
      api.applyPartDrop(payload.part, preview.cursorPos);
      return;
    }

    api.applyTextDrop(payload.text, preview.cursorPos);
  };

  const drag = useCanvasDrag({
    hitTest: hitTestDrop,
    onDrop: handleCanvasDrop,
  });

  // 零件開始按下，準備短按或拖移
  const handlePartPointerDown = (
    part: KaomojiPart,
    label: string,
    event: PointerEvent<HTMLButtonElement>,
  ) => {
    drag.bindSource({ kind: "part", part, label }).onPointerDown(event);
  };

  // 托盤項目開始按下，準備短按或拖移
  const handleTrayPointerDown = (
    text: string,
    event: PointerEvent<HTMLButtonElement>,
  ) => {
    drag.bindSource({ kind: "tray", text, label: text }, "vertical").onPointerDown(event);
  };

  return (
    <main className="flex flex-col gap-6">
      <RemixCanvas
        dictionary={props.dictionary}
        templates={props.templates}
        parts={props.parts}
        defaultText={props.defaultText}
        saved={favorites.includes(canvasText)}
        dragActive={drag.dragging}
        dropPreview={drag.session?.preview ?? null}
        onCanvasTextChange={setCanvasText}
        onToggleSave={handleToggleSave}
        onCopied={rememberRecent}
        onCanvasApiChange={handleCanvasApiChange}
        onPartPointerDown={handlePartPointerDown}
        consumeDragClick={drag.consumeClickSuppression}
      />

      <StagingTray
        dictionary={props.dictionary}
        items={tray}
        onClear={handleClearTray}
        onCopied={rememberRecent}
        onItemPointerDown={handleTrayPointerDown}
        consumeDragClick={drag.consumeClickSuppression}
      />

      <div className="my-4">
        <AdSlot label={props.dictionary.ads.label} />
      </div>

      <DiscoveryWall
        locale={props.locale}
        dictionary={props.dictionary}
        presets={props.presets}
        onAddToTray={handleAddToTray}
        onCopied={rememberRecent}
      />

      <CanvasDropLayer session={drag.session} />
    </main>
  );
};

export default HomeStudio;
