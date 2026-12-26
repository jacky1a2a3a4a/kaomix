"use client";

// React
import { useCallback, useRef, useState, type PointerEvent } from "react";

// Components
import AdSlot from "@/components/AdSlot";
import CanvasDropLayer from "@/components/CanvasDropLayer";
import DiscoveryWall from "@/components/DiscoveryWall";
import HomeDirectory from "@/components/HomeDirectory";
import RemixCanvas, { type RemixCanvasApi } from "@/components/RemixCanvas";
import StagingTray from "@/components/StagingTray";

// Hooks
import { useCanvasDrag } from "@/hooks/use-canvas-drag";
import { useStoredList } from "@/hooks/use-stored-list";

// Utils & Configs
import { getExplorePresets, getLatestPresets } from "@/data";
import type { CanvasDragPayload, CanvasDropPreview } from "@/lib/canvas-drag";
import {
  prependUnique,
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
};

// 首頁工作室：串起工作台、托盤、主牆與 localStorage
const HomeStudio = (props: HomeStudioProps) => {
  const [tray, setTray] = useStoredList(STORAGE_KEYS.tray);
  const [favorites, setFavorites] = useStoredList(STORAGE_KEYS.favorites);
  const canvasApiRef = useRef<RemixCanvasApi | null>(null);
  const [canvasText, setCanvasText] = useState("");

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
  };

  // 記住畫布拖放 API
  const handleCanvasApiChange = useCallback((api: RemixCanvasApi | null) => {
    canvasApiRef.current = api;
  }, []);

  // 依座標判斷拖移落點
  const hitTestDrop = (
    clientX: number,
    clientY: number,
  ): CanvasDropPreview | null => {
    const api = canvasApiRef.current;
    const cursorPos = api?.hitTest(clientX, clientY);

    if (cursorPos === null || cursorPos === undefined) {
      return null;
    }

    return { cursorPos };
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

  // 模板開始按下，準備拖移放入畫布
  const handleTemplatePointerDown = (
    text: string,
    event: PointerEvent<HTMLButtonElement>,
  ) => {
    drag.bindSource({ kind: "template", text, label: text }).onPointerDown(event);
  };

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
    drag.bindSource({ kind: "tray", text, label: text }).onPointerDown(event);
  };

  // 探索牆卡片開始按下，準備短按或拖移
  const handleWallPointerDown = (
    text: string,
    event: PointerEvent<HTMLButtonElement>,
  ) => {
    drag
      .bindSource({ kind: "wall", text, label: text }, { holdOnTouch: true })
      .onPointerDown(event);
  };

  return (
    <main className="flex flex-col gap-6">
      <RemixCanvas
        dictionary={props.dictionary}
        templates={props.templates}
        parts={props.parts}
        saved={favorites.includes(canvasText)}
        dragActive={drag.dragging}
        dropPreview={drag.session?.preview ?? null}
        onCanvasTextChange={setCanvasText}
        onToggleSave={handleToggleSave}
        onCanvasApiChange={handleCanvasApiChange}
        onPartPointerDown={handlePartPointerDown}
        onTemplatePointerDown={handleTemplatePointerDown}
        consumeDragClick={drag.consumeClickSuppression}
      />

      <StagingTray
        dictionary={props.dictionary}
        items={tray}
        onClear={handleClearTray}
        onItemPointerDown={handleTrayPointerDown}
        consumeDragClick={drag.consumeClickSuppression}
      />

      <div className="my-4">
        <AdSlot label={props.dictionary.ads.label} />
      </div>

      <DiscoveryWall
        dictionary={props.dictionary}
        title={props.dictionary.home.latestTitle}
        hint={props.dictionary.home.latestHint}
        presets={getLatestPresets()}
        allPresets={props.presets}
        onAddToTray={handleAddToTray}
        onItemPointerDown={handleWallPointerDown}
        consumeDragClick={drag.consumeClickSuppression}
      />

      <DiscoveryWall
        dictionary={props.dictionary}
        title={props.dictionary.home.wallTitle}
        hint={props.dictionary.home.wallHint}
        presets={getExplorePresets()}
        allPresets={props.presets}
        onAddToTray={handleAddToTray}
        onItemPointerDown={handleWallPointerDown}
        consumeDragClick={drag.consumeClickSuppression}
      />

      <HomeDirectory
        locale={props.locale}
        dictionary={props.dictionary}
        presets={props.presets}
        onAddToTray={handleAddToTray}
        onItemPointerDown={handleWallPointerDown}
        consumeDragClick={drag.consumeClickSuppression}
      />

      <CanvasDropLayer session={drag.session} />
    </main>
  );
};

export default HomeStudio;
